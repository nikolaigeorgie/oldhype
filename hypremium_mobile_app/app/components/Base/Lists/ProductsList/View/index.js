import React, { PureComponent } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ProductListView extends PureComponent {
  render() {
    const { products } = this.props;
    return (
      <FlatList
        style={styles.productList}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
        horizontal={false}
        numColumns={2}
        scrollEnabled={false}
        initialNumToRender={4}
        data={products}
        keyExtractor={this.props.keyExtractor}
        renderItem={this.props.renderItem}
      />
    );
  }
}

ProductListView.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
};

export default ProductListView;
