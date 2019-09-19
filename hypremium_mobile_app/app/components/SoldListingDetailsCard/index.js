import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Animated } from 'react-native';
import { Colors } from '../../themes';
import FastImage from '../FastImage/index';
import styles from './styles';
import { humanizeSize } from '../../lib/utils/ListingUtils';
import BorderedButton from '../Base/Buttons/BorderedButton';

const CARD_BOTTOM_START_OFFSET = 80;
const CARD_BOTTOM_END_OFFSET = 0;
const damping = 15;
const stiffness = 105;
const LOWER_CARD_ANIMATION_DELAY = 350;

class SoldListingDetailsCard extends PureComponent {
  constructor(props) {
    super(props);
    this.bottom = new Animated.Value(CARD_BOTTOM_START_OFFSET);
    this.viewButtonOnPress = this.viewButtonOnPress.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      Animated.spring(this.bottom, {
        toValue: CARD_BOTTOM_END_OFFSET,
        stiffness,
        damping,
      }).start();
    }, LOWER_CARD_ANIMATION_DELAY);
  }

  viewButtonOnPress() {
    this.props.viewButtonOnPress(this.props.hasShipped);
  }

  render() {
    const { photos, size, price } = this.props;
    return (
      <View style={styles.detailsCardContainer}>
        <View style={styles.productContainer}>
          <View style={styles.orderTextContainer}>
            <Text style={styles.orderLabelText}>
              Order
              <Text style={styles.orderText}> #{this.props.orderNumber}</Text>
            </Text>
          </View>
          <View style={styles.mainImageContainer}>
            <FastImage
              resizeMode="contain"
              source={{ uri: photos[0] }}
              style={[styles.detailsImage]}
            />
          </View>
          <View style={styles.buttonContainer}>
            <BorderedButton
              title={
                this.props.hasShipped ? 'VIEW SHIPPING LABEL' : 'VIEW TIMER'
              }
              onPress={this.viewButtonOnPress}
              buttonStyle={styles.viewShippingButton}
              textStyle={styles.shippingLabelButtonText}
              selectedColor={Colors.green}
            />
          </View>
        </View>
        <Animated.View
          style={[styles.productInfoContainer, { bottom: this.bottom }]}
        >
          <View style={styles.listingPriceSizeContainer}>
            <Text style={styles.productSize}>{humanizeSize(size)}</Text>
            <Text style={styles.price} numberOfLines={2}>
              ${price}
            </Text>
          </View>
        </Animated.View>
      </View>
    );
  }
}

SoldListingDetailsCard.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  size: PropTypes.string.isRequired,
  price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  orderNumber: PropTypes.string.isRequired,
  viewButtonOnPress: PropTypes.func.isRequired,
  hasShipped: PropTypes.bool.isRequired,
};

export default SoldListingDetailsCard;
