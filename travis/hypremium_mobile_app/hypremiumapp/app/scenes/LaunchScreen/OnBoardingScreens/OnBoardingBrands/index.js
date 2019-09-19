import React, { PureComponent } from 'react';
import { View, ScrollView } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import OnBoardingTemplateScreen from '../OnBoardingTemplateScreen';
import BrandsList from '../../../../components/Base/Lists/BrandsList';
import styles from './styles';
import { updateOnboardingState } from '../../../../lib/AmplifyUtils';
import { updateUserBrands } from '../../../../redux/User/Data/actions';
import { reportError } from '../../../../redux/Errors/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';

class OnBoardingBrands extends PureComponent {
  constructor(props) {
    super(props);

    const brands = [];
    if (this.props.brands) {
      this.props.brands.forEach((brand, index) => {
        const brandInfo = {
          id: brand.id,
          isSelected: false,
          imageUrl: brand.logo,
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
    this.updateFilterState = this.updateFilterState.bind(this);
  }

  componentDidMount() {
    trackScreenView('onBoardingBrandsScreen');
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
      NavigationActions.onBoardingSizesScreen();
    } catch (err) {
      await dispatch(reportError(err));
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

  render() {
    return (
      <View style={styles.container}>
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
      </View>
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
  authenticated: PropTypes.bool.isRequired,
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
