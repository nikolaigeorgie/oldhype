import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-image-progress';
import moment from 'moment';
import styles from './styles';
import {
  orderStateColor,
  orderStateTitle,
} from '../../../../../lib/utils/OrderUtils';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

class OfferOrderItemView extends PureComponent {
  renderStatus() {
    if (!this.props.isOffer) {
      const { order_number: id, state } = this.props.item;
      return (
        <Text style={styles.orderNumberText} ellipsizeMode="tail">
          {`Order #${id}\n${orderStateTitle(state)}`}
        </Text>
      );
    }
    return <Text style={styles.orderNumberText}>Offer Live</Text>;
  }

  render() {
    const { isOffer, item } = this.props;
    const {
      state,
      charge_amount: chargeAmount,
      updated_at: actionDeadline,
    } = item;

    const { product } = isOffer ? item : item.listing;

    const date = moment(actionDeadline).format('MMMM DD, YYYY');

    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        style={styles.productRowView}
      >
        <Image
          resizeMode="contain"
          source={{ uri: safeImage(product.photos_thumb) }}
          style={styles.productImage}
        />

        <View style={styles.productInfoView}>
          <Text
            style={styles.productText}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {product.name}
          </Text>
          <View style={styles.statusContainer}>{this.renderStatus()}</View>
          <Text
            style={styles.orderDateText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
            ellipsizeMode="tail"
          >
            {date}
          </Text>
          <View style={styles.priceAndDot}>
            <Text
              style={styles.priceText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.4}
              ellipsizeMode="tail"
            >
              {`$${chargeAmount / 100}`}
            </Text>
            <View
              style={[
                styles.headerStatusCircle,
                { backgroundColor: orderStateColor(state) },
              ]}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  }
}

OfferOrderItemView.propTypes = {
  item: PropTypes.shape({
    order_number: PropTypes.string,
    state: PropTypes.string,
    listing: PropTypes.shape({
      product: PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string),
      }),
    }),
  }).isRequired,
  isOffer: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default OfferOrderItemView;
