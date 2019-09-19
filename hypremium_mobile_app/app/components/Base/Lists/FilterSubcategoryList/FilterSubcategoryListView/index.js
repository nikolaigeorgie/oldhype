import React, { Component } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import FilterSubCategoryItem from '../../../ListItems/FilterSubCategoryItem';

class FilterSubCategoryListView extends Component {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
    this.returnKeyExtractor = this.returnKeyExtractor.bind(this);
  }

  returnKeyExtractor(item) {
    return `${this.props.keyExtractor}${item.id}`;
  }

  renderItem({ item }) {
    return <FilterSubCategoryItem item={item} onChange={this.props.onChange} />;
  }

  render() {
    return (
      <FlatList
        scrollEnabled={false}
        style={styles.container}
        data={this.props.data}
        renderItem={this.renderItem}
        extraData={this.props}
        keyExtractor={this.returnKeyExtractor}
      />
    );
  }
}

FilterSubCategoryListView.propTypes = {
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

export default FilterSubCategoryListView;
