import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import FilterModalView from './FilterModalView';
import {
  formatFilterData,
  PRICE_MAX_CEILING,
  PRICE_MIN_FLOOR,
  setupFilterStates,
} from '../../lib/utils/FilterUtils';
import { resetFilters, updateFilters } from '../../redux/Filter/actions';

const returnTotalCount = (selected, outOf) => `${selected}/${outOf} Selected`;
const returnTotalPriceCount = (selected, outOf) => `$${selected} - $${outOf}`;

class FilterModal extends Component {
  constructor(props) {
    super(props);

    const { priceFloor, priceCeiling } = this.props.filters.appliedFilters;
    const priceMin = priceFloor === '' ? PRICE_MIN_FLOOR : priceFloor;
    const priceMax = priceCeiling === '' ? PRICE_MAX_CEILING : priceCeiling;
    this.state = {
      scrollEnabled: true,
      clothingSizes: this.props.filters.coreData.clothingSizes,
      pantSizes: this.props.filters.coreData.pantSizes,
      shoeSizes: this.props.filters.coreData.shoeSizes,
      brands: this.props.filters.coreData.brands,
      subcategories: this.props.filters.coreData.subcategories,
      priceRange: { min: priceMin, max: priceMax },
      activeFilters: this.props.filters.activeFilters,
      totalSizes:
        this.props.filters.coreData.pantSizes.length +
        this.props.filters.coreData.shoeSizes.length +
        this.props.filters.coreData.clothingSizes.length,
    };

    this.emptyFilterState = this.emptyFilterState.bind(this);
    this.clearAllFilters = this.clearAllFilters.bind(this);
    this.applyFilterButtonPressed = this.applyFilterButtonPressed.bind(this);
    this.updateFilterState = this.updateFilterState.bind(this);
    this.updateSubcategoryState = this.updateSubcategoryState.bind(this);
    this.updatePriceState = this.updatePriceState.bind(this);
    this.updateSizes = this.updateSizes.bind(this);
    this.closeFilterModal = this.closeFilterModal.bind(this);
    this.selectAllSubcategoriesFor = this.selectAllSubcategoriesFor.bind(this);
    this.getSizeFilterCount = this.getSizeFilterCount.bind(this);
    this.enableScroll = this.enableScroll.bind(this);
    this.disableScroll = this.disableScroll.bind(this);
  }

  getSizeFilterCount() {
    let count = 0;
    const { activeFilters } = this.state;
    count += activeFilters.clothingSizes > 0 ? 1 : 0;
    count += activeFilters.shoeSizes > 0 ? 1 : 0;
    count += activeFilters.pantSizes > 0 ? 1 : 0;
    return count;
  }

  closeFilterModal() {
    Navigation.dismissModal(this.props.componentId);
  }

  async applyFilterButtonPressed() {
    const updatedFilters = formatFilterData(
      this.state.pantSizes,
      this.state.clothingSizes,
      this.state.shoeSizes,
      this.state.subcategories,
      this.state.brands,
      this.state.priceRange,
    );

    await this.props.dispatch(
      updateFilters({
        appliedFilters: updatedFilters,
        activeFilters: this.state.activeFilters,
        coreData: {
          brands: this.state.brands,
          shoeSizes: this.state.shoeSizes,
          clothingSizes: this.state.clothingSizes,
          pantSizes: this.state.pantSizes,
          subcategories: this.state.subcategories,
        },
      }),
    );
    this.closeFilterModal();
    this.props.applyFilter();
  }

  async clearAllFilters() {
    this.emptyFilterState('clear'); // resets this filter state
    await this.props.dispatch(resetFilters());
    await setupFilterStates(
      this.props.dispatch,
      this.props.brands,
      this.props.clothingSizes,
      this.props.pantSizes,
      this.props.shoeSizes,
      this.props.subcategories,
    );
    this.closeFilterModal();
    this.props.applyFilter(); // resets state of items
  }

  emptyFilterState() {
    const { priceFloor, priceCeiling } = this.props.filters.appliedFilters;
    const priceMin = priceFloor === '' ? PRICE_MIN_FLOOR : priceFloor;
    const priceMax = priceCeiling === '' ? PRICE_MAX_CEILING : priceCeiling;
    const state = {
      scrollEnabled: true,
      clothingSizes: this.props.filters.coreData.clothingSizes,
      pantSizes: this.props.filters.coreData.pantSizes,
      shoeSizes: this.props.filters.coreData.shoeSizes,
      brands: this.props.filters.coreData.brands,
      subcategories: this.props.filters.coreData.subcategories,
      priceRange: { min: priceMin, max: priceMax },
      activeFilters: this.props.filters.activeFilters,
      totalSizes:
        this.props.filters.coreData.pantSizes.length +
        this.props.filters.coreData.shoeSizes.length +
        this.props.filters.coreData.clothingSizes.length,
    };
    this.setState(state);
  }

  updateFilterState(index, filterType) {
    const updateFilterState = this.state[filterType].slice();
    updateFilterState[index].isSelected = !updateFilterState[index].isSelected;
    const updateFilterIncrement = updateFilterState[index].isSelected ? 1 : -1;
    const { activeFilters } = this.state;
    const updatedFilterCount =
      this.state.activeFilters[filterType] + updateFilterIncrement;
    const totalFilters = Object.assign({}, activeFilters, {
      [filterType]: updatedFilterCount,
    });

    this.setState({
      [filterType]: updateFilterState,
      activeFilters: totalFilters,
    });
  }

  updateSizes(index, filterType) {
    const updateFilterState = this.state[filterType].slice();
    updateFilterState[index].isSelected = !updateFilterState[index].isSelected;

    const updateFilterIncrement = updateFilterState[index].isSelected ? 1 : -1;
    const { activeFilters } = this.state;

    const updatedFilterCount =
      this.state.activeFilters[filterType] + updateFilterIncrement;

    const totalFilters = Object.assign({}, activeFilters, {
      [filterType]: updatedFilterCount,
    });
    this.setState({
      [filterType]: updateFilterState,
      activeFilters: totalFilters,
    });
  }

  updateSubcategoryState(subcategory) {
    const { subcategories } = this.state;
    const index = subcategories.findIndex(item => item.id === subcategory.id);
    subcategories[index].isSelected = !subcategories[index].isSelected;
    const updateFilterIncrement = subcategories[index].isSelected ? 1 : -1;
    const { activeFilters } = this.state;
    const updatedFilterCount =
      this.state.activeFilters.categories + updateFilterIncrement;
    const totalFilters = Object.assign({}, activeFilters, {
      categories: updatedFilterCount,
    });
    this.setState({
      subcategories,
      activeFilters: totalFilters,
    });
  }

  selectAllSubcategoriesFor(category, toValue) {
    const { subcategories, activeFilters } = this.state;
    let subcategoriesSelected = 0;

    subcategories.forEach((subcategory, index) => {
      if (
        subcategory.categoryId === category &&
        subcategory.isSelected !== toValue
      ) {
        subcategories[index].isSelected = toValue;
        subcategoriesSelected += 1;
      }
    });
    const updatedFilterCount =
      activeFilters.categories + subcategoriesSelected * (toValue ? 1 : -1);
    const totalFilters = Object.assign({}, activeFilters, {
      categories: updatedFilterCount,
    });
    this.setState({
      subcategories,
      activeFilters: totalFilters,
    });
  }

  updatePriceState(prices) {
    const priceRange = Object.assign(
      {},
      {
        min: prices[0],
        max: prices[1] || PRICE_MAX_CEILING,
      },
    );
    this.setState({ priceRange });
  }

  enableScroll() {
    this.setState({ scrollEnabled: true });
  }

  disableScroll() {
    this.setState({ scrollEnabled: false });
  }

  render() {
    return (
      <FilterModalView
        activeFilters={this.state.activeFilters}
        onCancel={this.closeFilterModal}
        clearAllFilters={this.clearAllFilters}
        applyFilterButtonPressed={this.applyFilterButtonPressed}
        updateFilterState={this.updateFilterState}
        /* BRANDS */
        brandsIsVisible={this.props.brandsIsVisible}
        brands={this.state.brands}
        totalSelectedBrands={returnTotalCount(
          this.state.activeFilters.brands,
          this.state.brands.length,
        )}
        /* CATEGORIES */
        categories={this.props.categories}
        allSubcategories={this.state.subcategories}
        categoriesIsVisible={this.props.categoriesIsVisible}
        updateSubcategoryState={this.updateSubcategoryState}
        selectAllSubcategoriesFor={this.selectAllSubcategoriesFor}
        totalSelectedCategories={returnTotalCount(
          this.state.activeFilters.categories,
          this.state.subcategories.length,
        )}
        /* SIZES */
        shoeSizes={this.state.shoeSizes}
        clothingSizes={this.state.clothingSizes}
        pantSizes={this.state.pantSizes}
        totalSizes={this.state.totalSizes}
        updateSizes={this.updateSizes}
        totalSelectedSizes={returnTotalCount(this.getSizeFilterCount(), '3')}
        /* PRICE */
        totalSelectedPrice={returnTotalPriceCount(
          this.state.priceRange.min,
          this.state.priceRange.max,
        )}
        priceRange={this.state.priceRange}
        updatePriceState={this.updatePriceState}
        scrollEnabled={this.state.scrollEnabled}
        disableScroll={this.disableScroll}
        enableScroll={this.enableScroll}
      />
    );
  }
}

const mapStateToProps = state => ({
  allSizes: state.static.snippets.sizes,
  categories: state.inventory.categories.data.results,
  filters: state.filter,
  brands: state.inventory.brands.data.results,
  shoeSizes: state.static.snippets.sizes.Sneakers,
  clothingSizes: state.static.snippets.sizes['T-Shirts'],
  pantSizes: state.static.snippets.sizes.Pants,
  subcategories: state.inventory.subcategories.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

FilterModal.propTypes = {
  brandsIsVisible: PropTypes.bool,
  categoriesIsVisible: PropTypes.bool,
  applyFilter: PropTypes.func.isRequired,
  dispatch: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
  filters: PropTypes.shape({
    appliedFilters: PropTypes.shape({
      priceFloor: PropTypes.oneOfType(PropTypes.string, PropTypes.number)
        .isRequired,
      priceCeiling: PropTypes.oneOfType(PropTypes.string, PropTypes.number)
        .isRequired,
    }).isRequired,
    coreData: PropTypes.shape({
      clothingSizes: PropTypes.arrayOf(PropTypes.object),
      pantSizes: PropTypes.arrayOf(PropTypes.object),
      shoeSizes: PropTypes.arrayOf(PropTypes.object),
      brands: PropTypes.arrayOf(PropTypes.object),
      subcategories: PropTypes.arrayOf(PropTypes.object),
    }).isRequired,
    activeFilters: PropTypes.objectOf(PropTypes.number),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  brands: PropTypes.arrayOf(PropTypes.object).isRequired,
  clothingSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  pantSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  shoeSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  subcategories: PropTypes.arrayOf(PropTypes.object).isRequired,
};

FilterModal.defaultProps = {
  brandsIsVisible: true,
  categoriesIsVisible: true,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(FilterModal);
