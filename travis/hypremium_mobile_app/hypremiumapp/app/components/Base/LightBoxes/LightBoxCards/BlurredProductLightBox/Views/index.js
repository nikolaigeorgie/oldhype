import React, { PureComponent } from 'react';
import { TouchableWithoutFeedback, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import FastImage from '../../../../../FastImage/index';
import FavoriteTapAnimation from '../../../../../FavoriteTapAnimation/index';

class BlurredProductLightBoxView extends PureComponent {
  measureLayout(showSizeList) {
    this.refs[this.props.product.id]
      .getNode()
      .measure((fx, fy, width, height, px, py) => {
        this.props.setProductDetails({
          product: this.props.product,
          x: px,
          y: py,
          height,
          width,
          imageHeight: this.props.imageHeight,
          imageWidth: this.props.imageWidth,
          showSizeList,
        });
      });
  }

  render() {
    const { height, width, bottom, product, backgroundColor } = this.props;
    return (
      <Animated.View
        style={[
          this.props.style,
          styles.container,
          {
            transform: [
              { scaleX: this.props.scaleX },
              { scaleY: this.props.scaleY },
            ],
            height,
            width,
            bottom,
            backgroundColor,
          },
        ]}
        ref={product.id}
        useAnimatedDriver
      >
        <TouchableWithoutFeedback
          onPressIn={this.props.onPressIn}
          onPressOut={this.props.onPressOut}
          onPress={this.props.showProductDetails}
        >
          <Animated.View
            style={[
              styles.productImageContainer,
              {
                height: this.props.imageHeight,
                width: this.props.imageWidth,
                bottom,
              },
            ]}
            useAnimatedDriver
          >
            <FavoriteTapAnimation opacity={this.props.opacity} />
            <FastImage
              source={{
                uri: this.props.photo,
              }}
              photo={this.props.photo}
              style={[styles.productImage]}
              resizeMode="contain"
            />
          </Animated.View>
        </TouchableWithoutFeedback>
        {this.props.children}
      </Animated.View>
    );
  }
}

BlurredProductLightBoxView.propTypes = {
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
  height: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]).isRequired,
  width: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]).isRequired,
  imageWidth: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]).isRequired,
  imageHeight: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]).isRequired,
  backgroundColor: PropTypes.string.isRequired,
  bottom: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]).isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  scaleX: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  scaleY: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  photo: PropTypes.string.isRequired,
  onPressIn: PropTypes.func.isRequired,
  onPressOut: PropTypes.func.isRequired,
  showProductDetails: PropTypes.func.isRequired,
  setProductDetails: PropTypes.func.isRequired,
  style: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.objectOf(
        PropTypes.oneOfType([
          PropTypes.string,
          PropTypes.number,
          PropTypes.objectOf(
            PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
          ),
        ]),
      ),
    ),
    PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    ),
  ]).isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

export default BlurredProductLightBoxView;
