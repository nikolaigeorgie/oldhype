import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ProductListView from './View';

class ProductList extends PureComponent {
  render() {
    const { products } = this.props;
    return <ProductListView products={products} />;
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
};

export default ProductList;
