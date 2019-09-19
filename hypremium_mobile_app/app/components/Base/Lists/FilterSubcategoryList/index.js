import React, { Component } from 'react';
import PropTypes from 'prop-types';
import FilterSubCategoryListView from './FilterSubcategoryListView';

class FilterSubCategoryList extends Component {
  render() {
    return (
      <FilterSubCategoryListView
        data={this.props.data}
        onChange={this.props.onChange}
        keyExtractor={this.props.keyExtractor}
      />
    );
  }
}

FilterSubCategoryList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      itemText: PropTypes.string,
      isSelected: PropTypes.bool,
      id: PropTypes.number,
    }),
  ).isRequired,
  onChange: PropTypes.func.isRequired,
  keyExtractor: PropTypes.string.isRequired,
};

export default FilterSubCategoryList;
