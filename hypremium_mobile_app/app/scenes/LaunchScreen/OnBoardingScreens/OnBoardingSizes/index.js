import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import * as Animatable from 'react-native-animatable';
import OnBoardingTemplateScreen from '../OnBoardingTemplateScreen';
import RotatingCarousel from '../../../../components/Base/Lists/RotatingCarousel';
import { updateOnboardingState } from '../../../../lib/AmplifyUtils';
import { updateUserSizes } from '../../../../redux/User/Data/actions';
import styles from './styles';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';

const RADIX = 10;

class OnBoardingSizes extends Component {
  constructor(props) {
    super(props);

    const clothingSizes = [];
    if (this.props.clothingSizes) {
      this.props.clothingSizes.forEach(clothingSize => {
        clothingSizes.push({ size: clothingSize.size.toUpperCase() });
      });
    }
    const pantSizes = [];
    if (this.props.pantSizes) {
      this.props.pantSizes.forEach(pantSize => {
        pantSizes.push({ size: pantSize.size.toUpperCase() });
      });
    }
    const shoeSizes = [];
    if (this.props.shoeSizes) {
      this.props.shoeSizes.forEach(shoeSize => {
        shoeSizes.push({ size: shoeSize.size.toUpperCase() });
      });
    }

    const shoeSize = parseInt(shoeSizes.length / 2, RADIX);
    const clothingSize = parseInt(clothingSizes.length / 2, RADIX);
    const pantsSize = parseInt(pantSizes.length / 2, RADIX);

    this.state = {
      clothingSizes,
      pantSizes,
      shoeSizes,
      selectedShoeSize: shoeSizes[shoeSize].size,
      selectedPantSize: pantSizes[pantsSize].size,
      selectedClothingSize: clothingSizes[clothingSize].size,
    };

    this.nextPressed = this.nextPressed.bind(this);
    this.getClothingSize = this.getClothingSize.bind(this);
    this.getPantSize = this.getPantSize.bind(this);
    this.getShoeSize = this.getShoeSize.bind(this);
    this.registerContainerRef = this.registerContainerRef.bind(this);
  }

  componentDidMount() {
    this.container.fadeIn();
  }

  getClothingSize(size) {
    this.setState({ selectedClothingSize: size });
  }

  getPantSize(size) {
    this.setState({ selectedPantSize: size });
  }

  getShoeSize(size) {
    this.setState({ selectedShoeSize: size });
  }

  async nextPressed() {
    if (this.state.loading) return;
    this.setState({ loading: true });
    const { dispatch, uuid } = this.props;
    const {
      selectedClothingSize,
      selectedPantSize,
      selectedShoeSize,
    } = this.state;
    try {
      await dispatch(
        updateUserSizes(uuid, {
          clothing_size: selectedClothingSize,
          pant_size: selectedPantSize,
          shoe_size: selectedShoeSize,
        }),
      );
      await updateOnboardingState('CHECKOUT_SETUP');
      Navigation.setStackRoot(this.props.componentId, {
        component: {
          name: Routes.OnBoardingPaymentAndAddress,
        },
      });
    } catch (err) {
      this.setState({ loading: false });
      reportError(err);
    }
  }

  registerContainerRef(ref) {
    this.container = ref;
  }

  render() {
    return (
      <Animatable.View
        style={styles.container}
        ref={this.registerContainerRef}
        useNativeDriver
      >
        <OnBoardingTemplateScreen
          subHeader="Select your Sizes"
          navBarText="SIZE SELECTION"
          onPressNext={this.nextPressed}
          showBackArrow={false}
          isLoading={this.state.loading}
        >
          <RotatingCarousel
            data={this.state.clothingSizes}
            headerText="Clothing"
            onChangeData={this.getClothingSize}
          />
          <RotatingCarousel
            data={this.state.shoeSizes}
            headerText="Shoes"
            onChangeData={this.getShoeSize}
          />
          <RotatingCarousel
            data={this.state.pantSizes}
            headerText="Pants"
            onChangeData={this.getPantSize}
          />
        </OnBoardingTemplateScreen>
      </Animatable.View>
    );
  }
}

const mapStateToProps = state => ({
  shoeSizes: state.static.snippets.sizes.Sneakers,
  clothingSizes: state.static.snippets.sizes['T-Shirts'],
  pantSizes: state.static.snippets.sizes.Pants,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

OnBoardingSizes.propTypes = {
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  uuid: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OnBoardingSizes);
