import React, { Component } from 'react';
import PropTypes from 'prop-types';
import CollapsibleSection from '../../../../components/Base/Views/CollapsibleSection';
import FilterSubCategoryList from '../../../../components/Base/Lists/FilterSubcategoryList';

class FilterCategory extends Component {
  constructor(props) {
    super(props);
    const data = [];
    props.data.forEach(subcategory => {
      const index = this.props.allSubcategories.findIndex(
        item => item.id === subcategory.id,
      );
      const { isSelected } = this.props.allSubcategories[index];
      data.push({
        itemText: subcategory.name,
        id: subcategory.id,
        isSelected,
        categoryId: subcategory.category_id,
        boldAll: false,
      });
    });

    this.state = {
      data,
      isAllSelected: false,
    };
    this.onChange = this.onChange.bind(this);
    this.allSelected = this.allSelected.bind(this);
  }

  async onChange(subcategory) {
    const { data } = this.state;
    const index = data.findIndex(item => item.id === subcategory.id);
    data[index].isSelected = !data[index].isSelected;
    this.setState({
      data,
      boldAll: data.filter(datum => !datum.isSelected).length === 0,
    });
    this.props.onChange(subcategory);
  }

  async allSelected() {
    const { data } = this.state;
    const { selectAllSubcategoriesFor } = this.props;
    const setToValue =
      data.filter(subcategory => !subcategory.isSelected).length !== 0;

    selectAllSubcategoriesFor(data[0].categoryId, setToValue);
    const updatedSubcategories = data.map(subcategory =>
      Object.assign(subcategory, { isSelected: setToValue }),
    );
    this.setState({
      data: updatedSubcategories,
      boldAll: setToValue,
      isAllSelected: !this.state.isAllSelected,
    });
  }

  render() {
    return (
      <CollapsibleSection
        headerLabel={this.props.headerLabel}
        allSelected={this.allSelected}
        isAllSelected={this.state.isAllSelected}
        boldAll={this.state.boldAll}
      >
        <FilterSubCategoryList
          data={this.state.data}
          onChange={this.onChange}
          keyExtractor={this.props.keyExtractor}
        />
      </CollapsibleSection>
    );
  }
}

FilterCategory.propTypes = {
  allSubcategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      isSelected: PropTypes.bool,
      itemText: PropTypes.string,
    }),
  ).isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      category_id: PropTypes.number,
    }),
  ).isRequired,
  headerLabel: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  selectAllSubcategoriesFor: PropTypes.func.isRequired,
  keyExtractor: PropTypes.string.isRequired,
};

export default FilterCategory;
