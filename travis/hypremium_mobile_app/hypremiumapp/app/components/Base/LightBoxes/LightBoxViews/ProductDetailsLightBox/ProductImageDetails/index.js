import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import ProductLightBox from '../../../LightBoxCards/ProductLightBox/index';
import styles from './styles';
import {
  unabbreviateSize,
  unabbreviateSizeLowerCase,
} from '../../../../../../lib/utils/ProductUtils';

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
      <View
        style={{
          position: 'absolute',
          top: this.props.imageListTop,
        }}
      >
        <View
          style={[
            styles.container,
            {
              height,
              width,
            },
          ]}
        >
          <View style={styles.productInfoWrapper}>
            <View
              style={
                showPriceConfirmation ? styles.imageContainer : { flex: 1 }
              }
            >
              {this.renderTitleLabel()}
              <ProductLightBox
                product={this.props.product}
                width={this.props.width}
                height={this.props.height}
                isProductDetailsView={this.props.isProductDetailsView}
              />
              {this.renderSizeLabel()}
            </View>
            {this.props.showPriceConfirmation && (
              <View
                style={[
                  styles.sizeContainer,
                  { bottom: this.props.checkoutDetailsBottom },
                ]}
              >
                {this.renderBottomDetails(listing)}
              </View>
            )}
          </View>
        </View>
      </View>
    );
  }
}

ProductImageDetails.propTypes = {
  showPriceConfirmation: PropTypes.bool.isRequired,
  isOrderConfirmed: PropTypes.bool.isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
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
  imageListTop: PropTypes.oneOfType([
    PropTypes.number.isRequired,
    PropTypes.string.isRequired,
  ]).isRequired,
  checkoutDetailsBottom: PropTypes.number.isRequired,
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
