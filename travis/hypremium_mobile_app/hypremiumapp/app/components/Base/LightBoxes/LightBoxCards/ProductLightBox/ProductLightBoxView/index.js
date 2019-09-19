import React, { PureComponent } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import FastImage from '../../../../../FastImage/index';
import FavoriteTapAnimation from '../../../../../FavoriteTapAnimation/index';
import ProductItem from '../../../../ListItems/ProductItem';

class ProductLightBoxView extends PureComponent {
  measureLayout(showSizeList) {
    this.refs[this.props.product.id].measure(
      (fx, fy, width, height, px, py) => {
        this.props.navigateToProductDetails({
          product: this.props.product,
          x: px,
          y: py,
          height,
          width,
          showSizeList,
        });
      },
    );
  }

  render() {
    const { height, width, bottom, product } = this.props;
    return (
      <TouchableWithoutFeedback onPress={this.props.showProductDetails}>
        <View style={styles.container}>
          <View
            style={[styles.productImageContainer, { height, width, bottom }]}
            ref={product.id}
          >
            <FavoriteTapAnimation opacity={this.props.opacity} />
            {!this.props.isFeature && (
              <FastImage
                source={{
                  uri: this.props.photo,
                }}
                photo={this.props.photo}
                style={[styles.productImage]}
                resizeMode="contain"
              />
            )}
            {this.props.isFeature && <ProductItem data={this.props.product} />}
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ProductLightBoxView.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
      }),
    ),
    id: PropTypes.number.isRequired,
  }).isRequired,
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  width: PropTypes.number.isRequired,
  bottom: PropTypes.number.isRequired,

  showProductDetails: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  photo: PropTypes.string.isRequired,
  navigateToProductDetails: PropTypes.func.isRequired,
};

export default ProductLightBoxView;
