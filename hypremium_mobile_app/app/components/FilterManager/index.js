import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import FloatingFilterButton from '../Base/Buttons/FloatingFilterButton/index';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import { mainProductsPaginator } from '../HomeFeed/MyProductsFeed';
import { calculateFilterCountForButton } from '../../lib/utils/FilterUtils';

class FilterManager extends PureComponent {
  constructor(props) {
    super(props);

    this.filterButtonOnPress = this.filterButtonOnPress.bind(this);
    this.getScrollOffsetY = this.getScrollOffsetY.bind(this);
    this.applyFilter = this.applyFilter.bind(this);
  }

  getScrollOffsetY(event) {
    this.props.setFilterButtonOffsetY(event.nativeEvent.layout.y);
  }

  async applyFilter() {
    await this.props.dispatch(
      mainProductsPaginator.reset({
        subcategories: this.props.appliedFilters.filteredSubCategories,
        brands: this.props.appliedFilters.filteredBrands,
        sizes: this.props.appliedFilters.filteredSizes,
        availability: this.props.appliedFilters.availability,
        price_floor: this.props.appliedFilters.priceFloor,
        price_ceiling: this.props.appliedFilters.priceCeiling,
      }),
    );

    this.props.applyFilter();
  }

  filterButtonOnPress() {
    Navigation.showModal({
      stack: {
        children: [
          {
            component: {
              name: Routes.FilterModal,
              passProps: {
                categoriesIsVisible: this.props.categoriesIsVisible,
                brandsIsVisible: this.props.brandsIsVisible,
                applyFilter: () => this.applyFilter(),
              },
            },
          },
        ],
      },
    });
  }

  render() {
    const {
      prices: { priceCeiling, priceFloor },
      activeFilters,
      categoriesIsVisible,
      brandsIsVisible,
    } = this.props;
    return (
      <View onLayout={this.getScrollOffsetY}>
        <FloatingFilterButton
          onPress={this.filterButtonOnPress}
          buttonIsVisible={this.props.filterButtonIsVisible}
          filterCount={calculateFilterCountForButton(
            activeFilters,
            {
              priceFloor,
              priceCeiling,
            },
            categoriesIsVisible,
            brandsIsVisible,
          )}
        />
      </View>
    );
  }
}

FilterManager.propTypes = {
  applyFilter: PropTypes.func,
  brandsIsVisible: PropTypes.bool.isRequired,
  categoriesIsVisible: PropTypes.bool.isRequired,
  setFilterButtonOffsetY: PropTypes.func,
  filterButtonIsVisible: PropTypes.bool.isRequired,
  activeFilters: PropTypes.objectOf(PropTypes.number).isRequired,
  prices: PropTypes.shape({
    priceFloor: PropTypes.oneOfType(PropTypes.string, PropTypes.number),
    priceCeiling: PropTypes.oneOfType(PropTypes.string, PropTypes.number),
  }).isRequired,
  appliedFilters: PropTypes.shape({
    filteredSubCategories: PropTypes.string,
    filteredBrands: PropTypes.string,
    filteredSizes: PropTypes.string,
    availability: PropTypes.string,
    priceFloor: PropTypes.string,
    priceCeiling: PropTypes.string,
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
};

FilterManager.defaultProps = {
  setFilterButtonOffsetY: () => {},
  applyFilter: () => {},
};

const mapStateToProps = state => ({
  activeFilters: state.filter.activeFilters,
  prices: state.filter.appliedFilters,
  appliedFilters: state.filter.appliedFilters,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(FilterManager);
