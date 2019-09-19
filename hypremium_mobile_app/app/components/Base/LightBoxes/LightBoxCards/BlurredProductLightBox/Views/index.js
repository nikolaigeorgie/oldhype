import React, { PureComponent } from 'react';
import { TouchableWithoutFeedback, View, Animated, Text } from 'react-native';
import PropTypes from 'prop-types';
import FastImage from '../../../../../FastImage/index';
import { Colors, Styles } from '../../../../../../themes';
import styles from './styles';

class BlurredProductLightBoxView extends PureComponent {
  /* This method is called by the parent */
  /* eslint-disable react/no-string-refs */
  measureLayout(showSizeList, callBack) {
    this.refs[this.props.product.id]
      .getNode()
      .measure((fx, fy, width, height, px, py) => {
        callBack({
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

  isSoldOut() {
    return this.props.product.lowest_listing === 0;
  }

  showOrHideRender() {
    const { bottom, backgroundColor } = this.props;
    return (
      <TouchableWithoutFeedback
        onPressIn={this.props.onPressIn}
        onPressOut={this.props.onPressOut}
        onPress={this.props.showProductDetails}
      >
        <Animated.View
          style={[
            !this.props.isProductDetailsView && {
              ...Styles.blurredCardContainer,
            },
            {
              transform: [{ scale: this.props.scale }],
              backgroundColor,
              bottom,
              shadowOpacity: 0,
            },
            this.renderBackgroundShadow(0.1),
            !this.props.isProductDetailsView && styles.container,
            styles.cardContainer,
            !this.props.isProductDetailsView && this.props.style,
          ]}
          ref={this.props.product.id}
          useNativeDriver
        >
          <Animated.View
            style={[
              {
                height: this.props.imageHeight,
                width: this.props.imageWidth,
              },
            ]}
            useNativeDriver
          >
            <FastImage
              source={{ uri: this.props.photo }}
              photo={this.props.photo}
              style={[styles.productImage]}
              resizeMode="contain"
            />
          </Animated.View>
          {this.props.isUniqueLightBox && this.renderBottomText()}
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }

  renderBackgroundShadow(shadowOpacity) {
    if (this.props.isLightBoxCard) {
      return { shadowOpacity };
    }
    return { shadowOpacity: 0 };
  }

  renderBottomText() {
    if (this.props.product.sold_out && !this.props.isUniqueLightBox) {
      return <Text style={styles.soldOutText}>SOLD OUT</Text>;
    }

    const { lowest_listing: lowestListing } = this.props.product;

    if (!this.props.isProductDetailsView) {
      return (
        <View style={[styles.bottomCard, this.renderBackgroundShadow(0.06)]}>
          <View style={styles.textContainer}>
            <Text numberOfLines={2} style={styles.productName}>
              {this.props.product.name}
            </Text>
            <Text style={styles.productCategory}>
              {this.props.product.subcategory.category.name}
            </Text>
          </View>
          <View style={styles.priceContainer}>
            <Text
              style={[
                styles.priceStyle,
                {
                  color: this.isSoldOut() ? Colors.HLighterGray : Colors.black,
                },
              ]}
            >
              {this.isSoldOut() ? 'Sold Out' : `$${lowestListing}`}
            </Text>
          </View>
        </View>
      );
    }
    return <View />;
  }

  render() {
    const { index, isProductDetailsView, opened } = this.props;
    if (isProductDetailsView && !opened && index > 0) {
      return <View />;
    }
    return this.showOrHideRender();
  }
}

BlurredProductLightBoxView.propTypes = {
  isProductDetailsView: PropTypes.bool.isRequired,
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    subcategory: PropTypes.shape({
      category: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
    lowest_listing: PropTypes.number.isRequired,
    sold_out: PropTypes.bool.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
      }),
    ),
    id: PropTypes.number.isRequired,
  }).isRequired,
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
  scale: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  photo: PropTypes.string.isRequired,
  onPressIn: PropTypes.func.isRequired,
  onPressOut: PropTypes.func.isRequired,
  showProductDetails: PropTypes.func.isRequired,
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
  isUniqueLightBox: PropTypes.bool.isRequired,
  isLightBoxCard: PropTypes.bool.isRequired,
  opened: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
};

export default BlurredProductLightBoxView;
