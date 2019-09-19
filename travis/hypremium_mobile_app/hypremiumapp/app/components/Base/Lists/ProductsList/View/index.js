import React, { PureComponent } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import Scaled from '../../../../../themes/Scaled';

const width = Scaled.screen.width / 2;
const height = Scaled.screen.width / 1.7;

class ProductListView extends PureComponent {
  static keyExtractor(item) {
    return `Product${item.id}`;
  }

  static renderItem({ item }) {
    return (
      <ProductLightBox
        height={height}
        width={width}
        isRelatedProducts
        product={item}
        isFeature
      />
    );
  }
  render() {
    const { products } = this.props;
    return (
      <FlatList
        style={styles.productList}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        horizontal={false}
        numColumns={2}
        initialNumToRender={4}
        data={products}
        keyExtractor={ProductListView.keyExtractor}
        renderItem={ProductListView.renderItem}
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
};

export default ProductListView;
