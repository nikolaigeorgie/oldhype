import React, { Component } from 'react';
import { Text, View } from 'react-native';
import CurrencyFormatter from 'currency-formatter';
import PropTypes from 'prop-types';
import styles from './styles';

const currencyFormat = {
  locale: 'en-US',
  precision: 2,
  format: '%s%v',
};

class StripeTransactionsRowRightView extends Component {
  renderRightPortion() {
    const {
      amount,
      feeAmount,
      isPayout,
      isAuthenticated,
      isCanceled,
      isRejectedWithFee,
      isRejectedWithoutFee,
      isDeprecateRefund,
    } = this.props;

    if (isDeprecateRefund) {
      return (
        <View style={styles.centerContent}>
          <Text style={styles.sellerPenalizedText}>-10</Text>
          <Text style={styles.sellerPenalizedBlurb}>Points</Text>
        </View>
      );
    } else if (isPayout) {
      return (
        <View style={styles.centerContent}>
          <Text
            style={styles.transactionAmountText}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {CurrencyFormatter.format(amount / 100, currencyFormat)}
          </Text>
        </View>
      );
    } else if (isRejectedWithoutFee) {
      return (
        <View style={styles.centerContent}>
          <Text style={styles.sellerPenalizedText}>-10</Text>
          <Text style={styles.sellerPenalizedBlurb}>Points</Text>
        </View>
      );
    } else if (isRejectedWithFee) {
      return (
        <View style={styles.centerContent}>
          <Text
            style={styles.sellerPenalizedText}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            - {CurrencyFormatter.format(feeAmount / 100, currencyFormat)}
          </Text>
          <Text style={styles.sellerPenalizedBlurb}>-10 points</Text>
        </View>
      );
    } else if (isAuthenticated) {
      return (
        <View style={styles.centerContent}>
          <Text
            style={styles.transactionAmountText}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {CurrencyFormatter.format(amount / 100, currencyFormat)}
          </Text>
          <Text style={styles.pointsBlurb}>+2 Points</Text>
        </View>
      );
    } else if (isCanceled) {
      return (
        <View style={styles.centerContent}>
          <Text
            style={styles.transactionAmountText}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            $0
          </Text>
          <Text style={styles.pointsBlurb}>+2 Points</Text>
        </View>
      );
    }

    // isSale with no authentication or rejection yet
    return (
      <View style={styles.centerContent}>
        <Text
          style={styles.transactionAmountText}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {CurrencyFormatter.format(amount / 100, currencyFormat)}
        </Text>
      </View>
    );
  }

  render() {
    return <View style={styles.rightSide}>{this.renderRightPortion()}</View>;
  }
}

StripeTransactionsRowRightView.propTypes = {
  amount: PropTypes.number.isRequired,
  feeAmount: PropTypes.number.isRequired,
  // Booleans for state
  isAuthenticated: PropTypes.bool.isRequired,
  isCanceled: PropTypes.bool.isRequired,
  isRejectedWithFee: PropTypes.bool.isRequired,
  isRejectedWithoutFee: PropTypes.bool.isRequired,
  isPayout: PropTypes.bool.isRequired,
  isDeprecateRefund: PropTypes.bool.isRequired,
};

export default StripeTransactionsRowRightView;
