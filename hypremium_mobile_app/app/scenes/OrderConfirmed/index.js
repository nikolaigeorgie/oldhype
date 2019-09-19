import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Image from 'react-native-fast-image';
import moment from 'moment';
import styles from './styles';
import { identifyCreditCardByString } from '../../lib/utils/CreditCardIdentification';
import { safeImage } from '../../lib/utils/ImageUtils';

const OFFER_TOP = ifIphoneX(140) || '30%';
const ORDER_TOP = ifIphoneX(140) || '25%';

class OrderConfirmed extends Component {
  render() {
    const {
      isOrderConfirmed,
      product,
      cardStatus,
      creditBrand,
      offerSelected,
    } = this.props;
    const date = moment().format('MMMM D, YYYY');
    return (
      <View>
        {isOrderConfirmed && (
          <View
            style={[
              styles.detailsCard,
              { top: offerSelected ? OFFER_TOP : ORDER_TOP },
            ]}
          >
            <View style={styles.imageContainer}>
              <Image
                resizeMode="contain"
                style={styles.cardImage}
                source={{ uri: safeImage(product.photos_thumb) }}
              />
            </View>
            <View style={styles.detailCardDetails}>
              <Text
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.5}
                style={styles.detailCardTitle}
              >
                {product.name}
              </Text>
              <Text style={styles.orderDate}>{date}</Text>
              <TouchableOpacity style={styles.viewOrderStatusContainer}>
                <Image
                  source={identifyCreditCardByString(creditBrand)}
                  style={styles.brandImage}
                  resizeMode="contain"
                />
                <Text style={styles.cardText}>{cardStatus}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  }
}

OrderConfirmed.propTypes = {
  isOrderConfirmed: PropTypes.bool.isRequired,
  offerSelected: PropTypes.bool.isRequired,
  product: PropTypes.shape({
    photos: PropTypes.array,
    name: PropTypes.string,
  }).isRequired,
  creditBrand: PropTypes.string.isRequired,
  cardStatus: PropTypes.string.isRequired,
};

export default OrderConfirmed;
