import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Animated, Text } from 'react-native';
import {
  unabbreviateSize,
  unabbreviateSizeLowerCase,
} from '../../../../../../lib/utils/ProductUtils';
import styles from './styles';
import LightBoxList from '../../../LightBoxList';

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

  renderPhotos() {
    if (this.props.isHighResPhoto) {
      return this.props.product.photos_iphone;
    }
    return this.props.product.photos_thumb;
  }

  render() {
    const { showPriceConfirmation, height, width, listing } = this.props;
    return (
      <Animated.View
        style={[styles.container, { height, width }]}
        useNativeDriver
      >
        <View style={styles.productInfoWrapper}>
          <Animated.View
            style={[
              {
                bottom: this.props.imageContainerBottom,
                justifyContent: 'center',
              },
              showPriceConfirmation ? styles.imageContainer : { flex: 1 },
            ]}
          >
            {this.renderTitleLabel()}

            <LightBoxList
              data={this.renderPhotos()}
              backgroundColor={this.props.backgroundColor}
              imageHeight={this.props.imageHeight}
              imageWidth={this.props.imageWidth}
              bottom={this.props.imageBottom}
              product={this.props.product}
              isProductDetailsView={this.props.isProductDetailsView}
              isDisabled
              registerRef={this.props.registerPhotoListRef}
              isUniqueLightBox={this.props.isUniqueLightBox}
              isHighResPhoto={this.props.isHighResPhoto}
              dotsIsHidden={
                this.props.product.photos_iphone.length < 2 ||
                !this.props.opened ||
                this.props.showPriceConfirmation
              }
              opened={this.props.opened}
              showPriceConfirmation={this.props.showPriceConfirmation}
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
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  imageHeight: PropTypes.number.isRequired,
  imageContainerBottom: PropTypes.number.isRequired,
  imageBottom: PropTypes.number.isRequired,
  backgroundColor: PropTypes.string.isRequired,
  imageWidth: PropTypes.number.isRequired,
  product: PropTypes.shape({
    photos_iphone: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string).isRequired,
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
  isHighResPhoto: PropTypes.bool.isRequired,
  isUniqueLightBox: PropTypes.bool.isRequired,
  registerPhotoListRef: PropTypes.func.isRequired,
  opened: PropTypes.bool.isRequired,
};

ProductImageDetails.defaultProps = {
  listing: {
    size: '',
  },
};

export default ProductImageDetails;
