import React, { Component } from 'react';
import PropTypes from 'prop-types';
import FilterSubCategoryItemView from './FilterSubCategoryItemView';

class FilterSubCategoryItem extends Component {
  constructor(props) {
    super(props);
    this.toggleSelection = this.toggleSelection.bind(this);
  }

  toggleSelection() {
    this.props.onChange(this.props.item);
  }

  render() {
    const { itemText, isSelected } = this.props.item;

    return (
      <FilterSubCategoryItemView
        name={itemText}
        selected={isSelected}
        switchSelection={this.toggleSelection}
      />
    );
  }
}

FilterSubCategoryItem.propTypes = {
  onChange: PropTypes.func.isRequired,
  item: PropTypes.shape({
    itemText: PropTypes.string,
    id: PropTypes.number,
    isSelected: PropTypes.bool,
  }).isRequired,
};

export default FilterSubCategoryItem;
