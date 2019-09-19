import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Animated } from 'react-native';
import FastImage from '../FastImage/index';
import styles from './styles';
import {
  unabbreviateSize,
  unabbreviateSizeLowerCase,
} from '../../lib/utils/ProductUtils';
import FeesContainer from '../FeesContainer';

const CARD_BOTTOM_START_OFFSET = 80;
const CARD_BOTTOM_END_OFFSET = 0;
const damping = 15;
const stiffness = 105;

class DetailsCard extends PureComponent {
  constructor(props) {
    super(props);
    this.bottom = new Animated.Value(CARD_BOTTOM_START_OFFSET);
  }

  componentDidMount() {
    setTimeout(() => {
      Animated.spring(this.bottom, {
        toValue: CARD_BOTTOM_END_OFFSET,
        stiffness,
        damping,
      }).start();
    }, 350);
  }

  renderOfferTitle(name) {
    if (this.props.isOffer) {
      return <Text style={styles.offerProductTitle}>{name}</Text>;
    }
    return <View />;
  }

  renderListingTitle(name, size) {
    if (!this.props.isOffer) {
      return (
        <View style={styles.mainCardTextContainer}>
          <Text
            style={styles.productNameText}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
          >
            {name}
          </Text>
          {this.renderOrderNumber()}
        </View>
      );
    }
    return (
      <View style={styles.offerSizeContainer}>
        <Text
          style={styles.offerSizeText}
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          Size {unabbreviateSizeLowerCase(size)}
        </Text>
      </View>
    );
  }

  renderFooterDetails() {
    const { price, isOffer, size } = this.props;
    if (isOffer) {
      return (
        <Text style={styles.offerPriceContainer}>
          <Text style={styles.offerPrice}>${price}</Text>
          {'   '}
          <Text>Highest Offer</Text>
        </Text>
      );
    }
    return (
      <View style={styles.listingPriceSizeContainer}>
        <Text style={styles.productSize}>{unabbreviateSize(size)}</Text>
        <Text style={styles.price} numberOfLines={2}>
          ${price}
        </Text>
      </View>
    );
  }

  renderOrderNumber() {
    if (this.props.isOrderDetails) {
      return (
        <Text style={styles.orderLabelText}>
          Order
          <Text style={styles.orderText}> #{this.props.orderNumber}</Text>
        </Text>
      );
    }
  }

  render() {
    const { name, photos, size } = this.props;
    return (
      <View style={styles.detailsCardContainer}>
        <View style={styles.productContainer}>
          {this.renderOfferTitle(name)}
          <View style={styles.mainImageContainer}>
            <FastImage
              resizeMode="contain"
              source={{ uri: photos[0] }}
              style={[styles.detailsImage]}
            />
          </View>
          {this.renderListingTitle(name, size)}
        </View>
        <Animated.View
          style={[styles.productInfoContainer, { bottom: this.bottom }]}
        >
          {this.renderFooterDetails()}
        </Animated.View>
      </View>
    );
  }
}

DetailsCard.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.string.isRequired,
  price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  isOffer: PropTypes.bool.isRequired,
  isOrderDetails: PropTypes.bool,
  orderNumber: PropTypes.string,
};

DetailsCard.defaultProps = {
  isOrderDetails: false,
  orderNumber: '',
};

export default DetailsCard;
