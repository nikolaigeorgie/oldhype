import React, { Component } from 'react';
import {
  TouchableOpacity,
  Text,
  Animated,
  TouchableWithoutFeedback,
  View,
  Image,
} from 'react-native';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import PinAndShareButton from '../../../../navigation/PinAndShareButton/index';
import styles from './styles';
import { Scaled } from '../../../../themes';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox';
import { safeImage } from '../../../../lib/utils/ImageUtils';

const X_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.15) || Scaled.screen.width * 0.25;

class AnimatedPopularCard extends Component {
  constructor(props) {
    super(props);

    this.transitionAnimation = this.transitionAnimation.bind(this);
    this.openProduct = this.openProduct.bind(this);
  }

  transitionAnimation(index) {
    const firstTranslateY = index === 0 ? -Scaled.screen.width * 0.04 : 0;
    const firstTranslateX = index === 0 ? 0 : -X_OFFSET;
    const firstScale = index === 0 ? 1 : 0.9;

    return {
      transform: [
        {
          translateY: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstTranslateY, -Scaled.screen.width * 0.036, 0],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstTranslateX, 0, X_OFFSET],
            extrapolate: 'clamp',
          }),
        },
        {
          scale: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstScale, 1, 0.9],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  disableAnimation(index) {
    return {
      transform: [
        {
          translateY: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0, 0, 0],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0, 0, 0],
            extrapolate: 'clamp',
          }),
        },
        {
          scale: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [1, 1, 1],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  openProduct(showSizeList) {
    this.lightBoxCard.getWrappedInstance().showProductDetails(showSizeList);
  }

  renderMinPrice() {
    const { lowest_listing: lowestListing } = this.props.product;
    const isSoldOut = lowestListing === 0;

    return (
      <Text style={isSoldOut ? styles.soldOut : styles.price}>
        {isSoldOut ? 'SOLD OUT' : `$${lowestListing}`}
      </Text>
    );
  }

  render() {
    const {
      name,
      id,
      brand: { logo_circle: brandLogoCircle },
    } = this.props.product;
    const { width } = Scaled.screen;

    return (
      <TouchableWithoutFeedback onPress={this.openProduct}>
        <Animated.View
          style={
            this.props.isGridView
              ? [
                  styles.gridViewContainer,
                  this.disableAnimation(this.props.index),
                ]
              : [
                  styles.containerView,
                  this.transitionAnimation(this.props.index),
                ]
          }
        >
          <Animated.View
            style={[this.props.isGridView ? { flex: 1 } : styles.container]}
          >
            {!this.props.isGridView && (
              <View style={styles.headerContainer}>
                <View style={styles.headerText}>
                  <View style={styles.brandImageContainer}>
                    <Image
                      style={styles.brandImage}
                      resizeMode="contain"
                      source={{ uri: brandLogoCircle }}
                    />
                  </View>
                  <View style={styles.priceContainer}>
                    {this.renderMinPrice()}
                  </View>
                </View>
                <Text style={styles.productTitle} numberOfLines={1}>
                  {name.toUpperCase()}
                </Text>
              </View>
            )}
            <View
              style={[
                this.props.isGridView
                  ? styles.imageStyle
                  : styles.horizontalCardStyle,
              ]}
            >
              <ProductLightBox
                componentId={this.props.componentId}
                ref={ref => {
                  this.lightBoxCard = ref;
                }}
                imageHeight={this.props.isGridView ? width * 0.5 : width * 0.5}
                imageWidth={this.props.isGridView ? width * 0.3 : width * 0.5}
                product={this.props.product}
                photo={safeImage(this.props.product.photos_iphone)}
              />
            </View>
            {!this.props.isGridView && (
              <View style={styles.footerContainer}>
                <View style={styles.pinShareButton}>
                  <PinAndShareButton productID={id} productName={name} />
                </View>
                <View style={styles.purchaseOptionsContainer}>
                  <View style={styles.purchaseButtonContainer}>
                    <TouchableOpacity
                      style={styles.purchaseButton}
                      onPress={() =>
                        this.lightBoxCard
                          .getWrappedInstance()
                          .showProductDetails()
                      }
                    >
                      <Text style={styles.purchaseText}>BUY NOW</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.makeOfferButtonContainer}>
                    <TouchableOpacity
                      style={styles.makeOfferButton}
                      onPress={() => this.openProduct(true)}
                    >
                      <Text style={styles.makeOfferText}>MAKE AN OFFER</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </Animated.View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}
AnimatedPopularCard.propTypes = {
  index: PropTypes.number.isRequired,
  animatedValue: PropTypes.shape({
    value: PropTypes.number,
    interpolate: PropTypes.func,
  }).isRequired,
  product: PropTypes.shape({
    id: PropTypes.number,
    photos_iphone: PropTypes.arrayOf(PropTypes.string.isRequired),
    name: PropTypes.string,
    photos: PropTypes.array,
    products: PropTypes.array,
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    lowest_listing: PropTypes.number.isRequired,
  }).isRequired,
  isGridView: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default AnimatedPopularCard;
