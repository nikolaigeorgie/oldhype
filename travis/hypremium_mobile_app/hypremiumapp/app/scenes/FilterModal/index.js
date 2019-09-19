import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import FilterModalView from './FilterModalView';

const returnTotalCount = (selected, outOf) => {
  return `${selected}/${outOf} Selected`;
};

const returnTotalPriceCount = (selected, outOf) => {
  return `$${selected} - $${outOf}`;
};

class FilterModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeFilters: {
        categories: 0,
        brands: 0,
        clothingSizes: 0,
        shoeSizes: 0,
        pantSizes: 0,
      },
      scrollEnabled: true,
    };
    this.emptyFilterState = this.emptyFilterState.bind(this);
    this.emptyFilterState('initial');
    this.clearAllFilters = this.clearAllFilters.bind(this);
    this.applyFilterButtonPressed = this.applyFilterButtonPressed.bind(this);
    this.updateFilterState = this.updateFilterState.bind(this);
    this.updateSubcategoryState = this.updateSubcategoryState.bind(this);
    this.updatePriceState = this.updatePriceState.bind(this);
    this.updateSizes = this.updateSizes.bind(this);
    this.onCancel = this.onCancel.bind(this);
    this.selectAllSubcategoriesFor = this.selectAllSubcategoriesFor.bind(this);
    this.getSizeFilterCount = this.getSizeFilterCount.bind(this);
    this.enableScroll = this.enableScroll.bind(this);
    this.disableScroll = this.disableScroll.bind(this);
  }

  shouldComponentUpdate(nextProps) {
    return nextProps.modalVisibility || this.props.modalVisibility;
  }

  onCancel() {
    this.props.onCancel();
  }

  getSizeFilterCount() {
    let count = 0;
    const { activeFilters } = this.state;
    count += activeFilters.clothingSizes > 0 ? 1 : 0;
    count += activeFilters.shoeSizes > 0 ? 1 : 0;
    count += activeFilters.pantSizes > 0 ? 1 : 0;
    return count;
  }

  applyFilterButtonPressed() {
    const selectedPantSizes = this.state.pantSizes
      .filter(item => item.isSelected === true)
      .map(item => item.itemText);
    const selectedClothingSizes = this.state.clothingSizes
      .filter(item => item.isSelected === true)
      .map(item => item.itemText);
    const selectedShoeSizes = this.state.shoeSizes
      .filter(item => item.isSelected === true)
      .map(item => item.itemText);
    const selectedSubcategories = this.state.subcategories
      .filter(item => item.isSelected === true)
      .map(item => item.id);
    const selectedBrands = this.state.brands
      .filter(item => item.isSelected === true)
      .map(item => item.id);

    this.props.applyFilter(
      selectedSubcategories,
      selectedBrands,
      selectedClothingSizes,
      selectedPantSizes,
      selectedShoeSizes,
      this.state.priceRange,
    );
  }

  clearAllFilters() {
    this.emptyFilterState('clear'); // resets this filter state
    this.props.onClear(); // resets state of items
  }

  emptyFilterState(tag) {
    const clothingSizes = [];
    if (this.props.clothingSizes) {
      this.props.clothingSizes.forEach(clothingSize => {
        clothingSizes.push({
          itemText: clothingSize.size.toUpperCase(),
          isSelected: false,
        });
      });
    }

    const pantSizes = [];
    if (this.props.pantSizes) {
      this.props.pantSizes.forEach(pantSize => {
        pantSizes.push({
          itemText: pantSize.size.toUpperCase(),
          isSelected: false,
        });
      });
    }

    const shoeSizes = [];
    if (this.props.shoeSizes) {
      this.props.shoeSizes.forEach(shoeSize => {
        shoeSizes.push({
          itemText: shoeSize.size.toUpperCase(),
          isSelected: false,
        });
      });
    }

    const brands = [];
    if (this.props.brands) {
      this.props.brands.forEach(brand => {
        const brandInfo = {
          id: brand.id,
          isSelected: false,
          imageUrl: brand.logo_black,
        };

        brands.push(brandInfo);
      });
    }
    let subcategories = [];
    this.props.subcategories.forEach(subcategory => {
      subcategories.push({
        itemText: subcategory.name,
        id: subcategory.id,
        isSelected: false,
        categoryId: subcategory.category_id,
      });
    });

    subcategories = subcategories.filter(category => category.itemText);

    const state = {
      scrollEnabled: true,
      clothingSizes,
      pantSizes,
      shoeSizes,
      brands,
      subcategories,
      priceRange: { min: 20, max: 10000 },
      activeFilters: {
        categories: 0,
        brands: 0,
        sizes: 0,
        clothingSizes: 0,
        shoeSizes: 0,
        pantSizes: 0,
      },
      totalSizes:
        this.props.pantSizes.length +
        this.props.shoeSizes.length +
        this.props.clothingSizes.length,
    };
    if (tag === 'initial') {
      this.state = state;
    } else {
      this.setState(state);
    }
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
    this.setState({
      [filterType]: updateFilterState,
    });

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
        max: prices[1] || 100000,
      },
    );
    this.setState({ priceRange });
  }

  selectedSizes() {
    const { clothingSizes, shoeSizes, pantSizes } = this.state.activeFilters;
    return clothingSizes + shoeSizes + pantSizes;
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
        modalVisibility={this.props.modalVisibility}
        onCancel={this.onCancel}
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
  brands: state.inventory.brands.data.results,
  shoeSizes: state.static.snippets.sizes.shoeSizes,
  clothingSizes: state.static.snippets.sizes.clothingSizes,
  pantSizes: state.static.snippets.sizes.pantSizes,
  allSizes: state.static.snippets.sizes,
  categories: state.inventory.categories.data.results,
  subcategories: state.inventory.subcategories.data.results,
});

FilterModal.propTypes = {
  modalVisibility: PropTypes.bool.isRequired,
  brandsIsVisible: PropTypes.bool,
  categoriesIsVisible: PropTypes.bool,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      logo: PropTypes.string,
      logo_white: PropTypes.string,
    }),
  ),
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ),
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
    }),
  ),
  subcategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
    }),
  ),
  onClear: PropTypes.func.isRequired,
  applyFilter: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

FilterModal.defaultProps = {
  brandsIsVisible: true,
  categoriesIsVisible: true,
  categories: [],
  shoeSizes: [],
  pantSizes: [],
  clothingSizes: [],
  brands: [],
  subcategories: [],
};

export default connect(
  mapStateToProps,
  null,
)(FilterModal);
