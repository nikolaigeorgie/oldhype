import React, { PureComponent } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import FastImage from '../../../../../FastImage/index';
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
          imageHeight: this.props.imageHeight,
          imageWidth: this.props.imageWidth,
          showSizeList,
        });
      },
    );
  }

  render() {
    const { index, isProductDetailsView, opened } = this.props;
    if (isProductDetailsView && !opened && index > 0) {
      return <View />;
    }
    return this.showOrHideRender();
  }

  showOrHideRender() {
    const { imageWidth, imageHeight, bottom, product } = this.props;
    return (
      <TouchableWithoutFeedback onPress={this.props.showProductDetails}>
        <View style={styles.wrapper}>
          <View
            style={[
              { height: imageHeight, width: imageWidth, bottom },
              styles.container,
            ]}
            ref={product.id}
          >
            <FastImage
              source={{
                uri: this.props.photo,
              }}
              photo={this.props.photo}
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          {this.props.isFeature && (
            <ProductItem data={this.props.product} width={imageWidth} />
          )}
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
  imageHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  isFeature: PropTypes.bool.isRequired,
  imageWidth: PropTypes.number.isRequired,
  bottom: PropTypes.number.isRequired,

  showProductDetails: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  photo: PropTypes.string.isRequired,
  navigateToProductDetails: PropTypes.func.isRequired,
  opened: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
  isProductDetailsView: PropTypes.bool.isRequired,
};

export default ProductLightBoxView;
