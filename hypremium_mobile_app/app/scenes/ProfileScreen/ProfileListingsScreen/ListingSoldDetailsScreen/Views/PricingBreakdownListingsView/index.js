import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { roundToFixed } from '../../../../../../lib/utils/NumberFormatter';

class PricingBreakdownListingsView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.lineItemContainer}>
          <Text style={styles.label}>Price</Text>
          <Text style={styles.amount}>${this.props.soldPrice}</Text>
        </View>
        <View style={styles.lineItemContainer}>
          <Text style={styles.label}>Listing Fee</Text>
          <Text style={styles.amount}>
            ${roundToFixed(this.props.listingFees)}
          </Text>
        </View>
        <View style={styles.lineItemContainer}>
          <Text style={styles.label}>Shipping Fee</Text>
          <Text style={styles.amount}>
            ${roundToFixed(this.props.shippingFee)}
          </Text>
        </View>
        <View style={styles.lineItemContainer}>
          <Text style={[styles.label, styles.bold]}>Payout Amount</Text>
          <Text style={[styles.amount, styles.bold]}>
            $
            {roundToFixed(
              this.props.soldPrice -
                this.props.shippingFee -
                this.props.listingFees,
            )}
          </Text>
        </View>
      </View>
    );
  }
}

PricingBreakdownListingsView.propTypes = {
  soldPrice: PropTypes.number.isRequired,
  shippingFee: PropTypes.number.isRequired,
  listingFees: PropTypes.number.isRequired,
};

export default PricingBreakdownListingsView;
