import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ProductListView from './View';
import Scaled from '../../../../themes/Scaled';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox';
import { safeImage } from '../../../../lib/utils/ImageUtils';

const keyExtractor = item => `Product${item.id}`;
const width = Scaled.screen.width / 2;
const height = Scaled.screen.width / 1.7;

class ProductList extends PureComponent {
  constructor(props) {
    super(props);

    this.renderItem = this.renderItem.bind(this);
  }

  renderItem({ item }) {
    return (
      <ProductLightBox
        key={item.id}
        imageHeight={height}
        componentId={this.props.componentId}
        imageWidth={width}
        product={item}
        photo={safeImage(item.photos_thumb)}
        isFeature
      />
    );
  }

  render() {
    const { products } = this.props;
    return (
      <ProductListView
        products={products}
        componentId={this.props.componentId}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

ProductList.propTypes = {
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
  componentId: PropTypes.string.isRequired,
};

export default ProductList;
