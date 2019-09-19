import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox/index';
import Scaled from '../../../../themes/Scaled';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class RelatedProducts extends Component {
  render() {
    return (
      <View>
        <View style={styles.productContainer}>
          <ProductLightBox
            imageHeight={Scaled.screen.width * 0.3}
            componentId={this.props.componentId}
            imageWidth={Scaled.screen.width * 0.3}
            product={this.props.item}
            photo={safeImage(this.props.item.photos_thumb)}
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
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default RelatedProducts;
