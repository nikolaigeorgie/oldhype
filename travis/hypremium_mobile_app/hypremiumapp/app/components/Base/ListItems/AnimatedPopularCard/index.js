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
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox/index';
import { Scaled } from '../../../../themes';

const IMAGE_HEIGHT_SMALL = 150;
const IMAGE_HEIGHT_LARGE = 200;
const X_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.15) || Scaled.screen.width * 0.25;

class AnimatedPopularCard extends Component {
  constructor(props) {
    super(props);

    this.transitionAnimation = this.transitionAnimation.bind(this);
    this.openProduct = this.openProduct.bind(this);
  }

  transitionAnimation(index) {
    const firstTranslateY =
      index === 0 ? -Scaled.screen.width * 0.03 : Scaled.screen.width * 0.08;
    const firstTranslateX = index === 0 ? 0 : -X_OFFSET;
    const firstScale = index === 0 ? 1 : 0.9;

    return {
      transform: [
        {
          translateY: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [
              firstTranslateY,
              -Scaled.screen.width * 0.03,
              Scaled.screen.width * 0.08,
            ],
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
    // TODO replace with new backend min price attribute
    if (this.props.product.listings) {
      const { listings } = this.props.product;
      const minPrice = Math.min(...listings.map(item => item.asking_price));
      return (
        <Text style={minPrice === Infinity ? styles.soldOut : styles.price}>
          {minPrice === Infinity ? 'SOLD OUT' : `$${minPrice}`}
        </Text>
      );
    }
  }

  render() {
    const { name, id, brand } = this.props.product;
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
                      source={{
                        uri: brand.logo || 'http://via.placeholder.com/350x150',
                      }}
                    />
                  </View>
                  <View style={styles.priceContainer}>
                    {this.renderMinPrice()}
                  </View>
                </View>
                <Text style={styles.productTitle}>{name.toUpperCase()}</Text>
              </View>
            )}
            <View
              style={
                this.props.isGridView
                  ? styles.imageStyle
                  : styles.horizontalCardStyle
              }
            >
              <ProductLightBox
                ref={ref => {
                  this.lightBoxCard = ref;
                }}
                width={
                  this.props.isGridView
                    ? IMAGE_HEIGHT_SMALL
                    : IMAGE_HEIGHT_LARGE
                }
                product={this.props.product}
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
                      <Text style={styles.purchaseText}>PURCHASE NOW</Text>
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
    name: PropTypes.string,
    photos: PropTypes.array,
    products: PropTypes.array,
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        asking_price: PropTypes.number,
      }).isRequired,
    ),
  }).isRequired,
  isGridView: PropTypes.bool.isRequired,
};

export default AnimatedPopularCard;
