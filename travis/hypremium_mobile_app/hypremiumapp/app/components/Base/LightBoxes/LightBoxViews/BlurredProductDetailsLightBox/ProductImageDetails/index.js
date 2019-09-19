import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Animated, Text } from 'react-native';
import BlurredProductLightBox from '../../../LightBoxCards/BlurredProductLightBox/index';
import {
  unabbreviateSize,
  unabbreviateSizeLowerCase,
} from '../../../../../../lib/utils/ProductUtils';
import styles from './styles';
import ProductLightBox from '../../../LightBoxCards/ProductLightBox';

class ProductImageDetails extends Component {
  renderBottomDetails(listing) {
    if (this.props.isOrderConfirmed) {
      return (
        <View style={styles.orderConfirmedDetails}>
          <Text>
            <Text style={styles.sizeLabel}>
              Size {unabbreviateSize(listing.size)} New
            </Text>
          </Text>
          <Text style={styles.totalPriceLabel}>{`$${this.props.price}`}</Text>
        </View>
      );
    }

    if (this.props.highestOffer) {
      return (
        <View style={styles.highestOfferContainer}>
          <Text style={styles.highestOfferPrice}>
            ${`${this.props.highestOffer}`}
          </Text>
          <Text style={styles.highestOfferLabel}>Highest Offer</Text>
        </View>
      );
    }

    return (
      <View style={styles.highestOfferContainer}>
        <Text style={styles.highestOfferLabel}>No Offers</Text>
      </View>
    );
  }

  renderTitleLabel() {
    const { product, showPriceConfirmation, isOrderConfirmed } = this.props;
    if (showPriceConfirmation && !isOrderConfirmed) {
      return (
        <Text
          style={styles.productNameText}
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.4}
        >
          {product.name}
        </Text>
      );
    }
    return <View />;
  }

  renderSizeLabel() {
    const { listing, showPriceConfirmation, isOrderConfirmed } = this.props;
    if (showPriceConfirmation && !isOrderConfirmed) {
      return (
        <Text
          style={styles.priceConfirmationSize}
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.4}
        >
          Size {unabbreviateSizeLowerCase(listing.size)}
        </Text>
      );
    }
    return <View />;
  }

  render() {
    const { showPriceConfirmation, height, width, listing } = this.props;
    return (
      <Animated.View
        style={[
          styles.container,
          {
            height,
            width,
          },
        ]}
        useAnimatedDriver
      >
        <View style={styles.productInfoWrapper}>
          <Animated.View
            style={[
              { bottom: this.props.imageContainerBottom },
              showPriceConfirmation ? styles.imageContainer : { flex: 1 },
            ]}
          >
            {this.renderTitleLabel()}
            <BlurredProductLightBox
              product={this.props.product}
              width={this.props.width}
              height={this.props.height}
              imageHeight={this.props.imageHeight}
              imageWidth={this.props.imageWidth}
              isProductDetailsView={this.props.isProductDetailsView}
              backgroundColor={this.props.backgroundColor}
              bottom={this.props.imageBottom}
            />
            {this.renderSizeLabel()}
          </Animated.View>
          {this.props.showPriceConfirmation && (
            <Animated.View
              style={[
                { bottom: this.props.imageContainerBottom },
                styles.sizeContainer,
              ]}
            >
              {this.renderBottomDetails(listing)}
            </Animated.View>
          )}
        </View>
      </Animated.View>
    );
  }
}

ProductImageDetails.propTypes = {
  showPriceConfirmation: PropTypes.bool.isRequired,
  isOrderConfirmed: PropTypes.bool.isRequired,
  height: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  width: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  imageHeight: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  imageContainerBottom: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  imageBottom: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  backgroundColor: PropTypes.string.isRequired,
  imageWidth: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  product: PropTypes.shape({
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    name: PropTypes.string.isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string.isRequired,
      }),
    ),
  }).isRequired,
  listing: PropTypes.shape({
    size: PropTypes.string.isRequired,
  }),
  price: PropTypes.string.isRequired,
  highestOffer: PropTypes.number.isRequired,
  isProductDetailsView: PropTypes.bool.isRequired,
};

ProductImageDetails.defaultProps = {
  listing: {
    size: '',
  },
};

export default ProductImageDetails;
