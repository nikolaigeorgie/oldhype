import React, { PureComponent } from 'react';
import { ScrollView } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import * as Animatable from 'react-native-animatable';
import OnBoardingTemplateScreen from '../OnBoardingTemplateScreen';
import BrandsList from '../../../../components/Base/Lists/BrandsList';
import styles from './styles';
import { updateOnboardingState } from '../../../../lib/AmplifyUtils';
import { updateUserBrands } from '../../../../redux/User/Data/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';

class OnBoardingBrands extends PureComponent {
  constructor(props) {
    super(props);

    const brands = [];
    if (this.props.brands) {
      this.props.brands.forEach((brand, index) => {
        const brandInfo = {
          id: brand.id,
          isSelected: false,
          imageUrl: brand.logo_circle,
          index,
        };

        brands.push(brandInfo);
      });
    }

    this.state = {
      brands,
      atLeastOneBrandSelected: false,
      loading: false,
    };

    this.nextPressed = this.nextPressed.bind(this);
    this.registerContainerRef = this.registerContainerRef.bind(this);
    this.updateFilterState = this.updateFilterState.bind(this);
  }

  componentDidMount() {
    trackScreenView('onBoardingBrandsScreen');
    this.container.fadeIn();
  }

  async nextPressed() {
    const { dispatch, uuid } = this.props;
    if (this.state.loading) return;
    this.setState({ loading: true });

    /* selectedBrands contains the brands we want to associate with the user */
    const selectedBrands = this.state.brands
      .filter(item => item.isSelected === true)
      .map(item => item.id);

    try {
      await dispatch(updateUserBrands(uuid, selectedBrands));
      await updateOnboardingState('SIZES_SETUP');

      Navigation.setStackRoot(this.props.componentId, {
        component: {
          name: Routes.OnBoardingSizes,
        },
      });
    } catch (err) {
      reportError(err);
      this.setState({ loading: false });
    }
  }

  updateFilterState(index) {
    const updateFilterState = this.state.brands.slice();
    updateFilterState[index].isSelected = !updateFilterState[index].isSelected;

    // if at least one brand is selected, change state to true
    const selectedFilters = updateFilterState.filter(
      brand => brand.isSelected === true,
    );

    const atLeastOneBrandSelected = selectedFilters.length > 0;
    this.setState({
      brands: updateFilterState,
      atLeastOneBrandSelected,
    });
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
          subHeader="Select your Favorite Brands"
          navBarText="BRAND SELECTION"
          onPressNext={this.nextPressed}
          disabled={!this.state.atLeastOneBrandSelected}
          showBackArrow={false}
          isLoading={this.state.loading}
        >
          <ScrollView style={styles.scrollContainer}>
            <BrandsList
              onChange={this.updateFilterState}
              data={this.state.brands}
              isWhite
            />
          </ScrollView>
        </OnBoardingTemplateScreen>
      </Animatable.View>
    );
  }
}

OnBoardingBrands.propTypes = {
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      logo: PropTypes.string,
      logo_opaque: PropTypes.string,
      logo_white: PropTypes.string,
    }),
  ),
  uuid: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

OnBoardingBrands.defaultProps = {
  brands: [],
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
  uuid: state.user.data.uuid,
  authenticated: state.core.authenticated,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OnBoardingBrands);
