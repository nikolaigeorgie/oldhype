import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox/index';

class RelatedProducts extends Component {
  render() {
    return (
      <View>
        <View style={styles.productContainer}>
          <ProductLightBox
            height={90}
            width={150}
            isRelatedProducts
            product={this.props.item}
          />
        </View>
      </View>
    );
  }
}

RelatedProducts.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string,
    id: PropTypes.number,
    key: PropTypes.number,
    photos: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default RelatedProducts;
