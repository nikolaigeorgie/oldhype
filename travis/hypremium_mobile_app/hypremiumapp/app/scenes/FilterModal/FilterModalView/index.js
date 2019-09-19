import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { ScrollView, View } from 'react-native';
import Modal from 'react-native-modal';
import FilterSection from '../../../components/Base/Views/FilterSection';
import FilterCategories from '../FilterCategories';
import FilterSizes from '../FilterSizes';
import FilterBrands from '../FilterBrands';
import PriceSlider from '../../../components/Base/Sliders/PriceSlider';
import FilterNavBar from '../../../components/Base/NavBars/FilterNavBar';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import styles from './styles';

class FilterModalView extends Component {
  render() {
    return (
      <Modal
        isVisible={this.props.modalVisibility}
        animationInTiming={500}
        animationOutTiming={500}
        style={styles.modalContainer}
      >
        <ScrollView
          style={styles.scrollContainer}
          contentInset={{ bottom: 200 }}
          contentContainer={styles.contentContainer}
          scrollEnabled={this.props.scrollEnabled}
        >
          <FilterNavBar
            onCancel={this.props.onCancel}
            applyFilterButtonPressed={this.props.applyFilterButtonPressed}
            onClear={this.props.clearAllFilters}
            activeFilters={this.props.activeFilters}
          />
          {this.props.categoriesIsVisible && (
            <FilterSection
              modalVisibility={this.props.modalVisibility}
              headerLabel="Categories"
              subtitleLabel={this.props.totalSelectedCategories}
            >
              <FilterCategories
                modalVisibility={this.props.modalVisibility}
                categories={this.props.categories}
                allSubcategories={this.props.allSubcategories}
                onChange={this.props.updateSubcategoryState}
                selectAllSubcategoriesFor={this.props.selectAllSubcategoriesFor}
              />
            </FilterSection>
          )}
          {this.props.brandsIsVisible && (
            <FilterSection
              modalVisibility={this.props.modalVisibility}
              headerLabel="Brands"
              subtitleLabel={this.props.totalSelectedBrands}
            >
              <FilterBrands
                brands={this.props.brands}
                brandsCount={this.props.activeFilters.brands}
                updateFilterState={this.props.updateFilterState}
              />
            </FilterSection>
          )}
          <FilterSection
            modalVisibility={this.props.modalVisibility}
            headerLabel="Sizes"
            subtitleLabel={this.props.totalSelectedSizes}
          >
            <FilterSizes
              clothingSizes={this.props.clothingSizes}
              pantSizes={this.props.pantSizes}
              shoeSizes={this.props.shoeSizes}
              updateFilterState={this.props.updateSizes}
            />
          </FilterSection>
          <FilterSection
            modalVisibility={this.props.modalVisibility}
            headerLabel="Price"
            subtitleLabel={this.props.totalSelectedPrice}
          >
            <PriceSlider
              onValuesChange={this.props.updatePriceState}
              priceRange={this.props.priceRange}
              disableScroll={this.props.disableScroll}
              enableScroll={this.props.enableScroll}
            />
          </FilterSection>
          <View style={styles.buttonContainer}>
            <WhiteButton
              widthPercentage="35%"
              text="APPLY"
              onPress={this.props.applyFilterButtonPressed}
            />
          </View>
        </ScrollView>
      </Modal>
    );
  }
}

FilterModalView.propTypes = {
  modalVisibility: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
  applyFilterButtonPressed: PropTypes.func.isRequired,
  clearAllFilters: PropTypes.func.isRequired,
  updateFilterState: PropTypes.func.isRequired,
  activeFilters: PropTypes.shape({
    categories: PropTypes.number,
    sizes: PropTypes.number,
    brands: PropTypes.number,
  }).isRequired,
  /* BRANDS */
  totalSelectedBrands: PropTypes.string.isRequired,
  brandsIsVisible: PropTypes.bool.isRequired,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      logo: PropTypes.string,
      logo_white: PropTypes.string,
    }),
  ).isRequired,
  /* CATEGORIES */
  allSubcategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      isSelected: PropTypes.bool,
      itemText: PropTypes.string,
    }),
  ).isRequired,
  updateSubcategoryState: PropTypes.func.isRequired,
  totalSelectedCategories: PropTypes.string.isRequired,
  categoriesIsVisible: PropTypes.bool.isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
    }),
  ).isRequired,
  /* SIZES */
  updateSizes: PropTypes.func.isRequired,
  totalSelectedSizes: PropTypes.string.isRequired,
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ).isRequired,
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ).isRequired,
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }),
  ).isRequired,
  /* PRICE */
  totalSelectedPrice: PropTypes.string.isRequired,
  priceRange: PropTypes.shape({
    min: PropTypes.number,
    max: PropTypes.number,
  }).isRequired,
  updatePriceState: PropTypes.func.isRequired,
  selectAllSubcategoriesFor: PropTypes.func.isRequired,
  enableScroll: PropTypes.func.isRequired,
  disableScroll: PropTypes.func.isRequired,
  scrollEnabled: PropTypes.bool.isRequired,
};

export default FilterModalView;
