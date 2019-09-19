import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import FilterCategory from './FilterCategory';
import styles from './styles';

class FilterCategories extends PureComponent {
  renderContent() {
    return this.props.categories.map(category => {
      const { name, subcategories } = category;
      return (
        <FilterCategory
          modalVisibility={this.props.modalVisibility}
          headerLabel={name}
          data={subcategories}
          allSubcategories={this.props.allSubcategories}
          onChange={this.props.onChange}
          keyExtractor={name}
          selectAllSubcategoriesFor={this.props.selectAllSubcategoriesFor}
        />
      );
    });
  }

  render() {
    return <View style={styles.container}>{this.renderContent()}</View>;
  }
}

FilterCategories.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      subcategories: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.number,
          name: PropTypes.string,
          category_id: PropTypes.number,
        }),
      ),
    }),
  ).isRequired,
  allSubcategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      isSelected: PropTypes.bool,
      itemText: PropTypes.string,
    }),
  ).isRequired,
  onChange: PropTypes.func.isRequired,
  selectAllSubcategoriesFor: PropTypes.func.isRequired,
  modalVisibility: PropTypes.bool.isRequired,
};

export default FilterCategories;
