import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-image-progress';
import moment from 'moment';
import styles from './styles';
import { orderStateColor } from '../../../../../lib/utils/OrderUtils';

class OfferOrderItemView extends PureComponent {
  renderStatus() {
    if (!this.props.isOffer) {
      const { order_number: id } = this.props.item;
      return (
        <Text style={styles.orderNumberText} ellipsizeMode="tail">
          {`Order #${id} Confirmed`}
        </Text>
      );
    }
    return <Text style={styles.orderNumberText}>Offer Confirmed</Text>;
  }

  render() {
    const { isOffer, item } = this.props;
    const { state, charge_amount: chargeAmount } = item;
    // TODO replace with date of creation
    const actionDeadline = '11/09/1996';
    const { product } = isOffer ? item : item.listing;

    const date = moment(actionDeadline).format('MMMM DD, YYYY');

    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        style={styles.productRowView}
      >
        <Image
          resizeMode="contain"
          source={{ uri: product.photos_thumb[0] }}
          style={styles.productImage}
        />

        <View style={styles.productInfoView}>
          <Text style={styles.productText} ellipsizeMode="tail">
            {product.name}
          </Text>
          <View style={styles.statusContainer}>
            {this.renderStatus()}
            <View
              style={[
                styles.headerStatusCircle,
                { backgroundColor: orderStateColor(state) },
              ]}
            />
          </View>
          <Text
            style={styles.orderDateText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
            ellipsizeMode="tail"
          >
            {date}
          </Text>
          <Text
            style={styles.priceText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
            ellipsizeMode="tail"
          >
            {`$${chargeAmount / 100}`}
          </Text>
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
