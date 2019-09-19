import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import Moment from 'moment';
import PropTypes from 'prop-types';
import styles from './styles';
import TransactionStatus from '../TransactionStatus';

const generateDate = date => {
  const momentDate = Moment(date);
  return `${momentDate.format('M/D/YY')}`;
};

class StripeTransactionsRowMiddleView extends PureComponent {
  renderHeaderText() {
    const {
      isSale,
      isAuthenticated,
      isCanceled,
      isRejectedWithFee,
      isRejectedWithoutFee,
      isPayout,
      isDeprecateRefund, // Deprecated, but needed for old users.
    } = this.props;
    if (isAuthenticated) {
      return 'Authenticated ';
    } else if (isCanceled) {
      return 'Cancelled ';
    } else if (isRejectedWithFee || isRejectedWithoutFee || isDeprecateRefund) {
      return 'Rejected ';
    } else if (isSale) {
      return 'Sale ';
    } else if (isPayout) {
      return 'Withdrawal';
    }

    return 'Order ';
  }

  renderOrderNumber() {
    if (!this.props.isPayout) {
      return (
        <Text
          style={[styles.transactionTypeText, styles.orderNumberUnderlineText]}
        >
          {`#${this.props.orderNumber}`}
        </Text>
      );
    }

    return null;
  }

  renderPayoutView() {
    const { createdAt } = this.props;
    return (
      <View style={styles.centeredContainer}>
        <View style={styles.payoutContainer}>
          <Text style={styles.transactionTypeText}>
            {this.renderHeaderText()}
            {this.renderOrderNumber()}
          </Text>
        </View>
        <Text style={styles.transactionDate}>{generateDate(createdAt)}</Text>
      </View>
    );
  }

  renderSaleView() {
    const {
      createdAt,
      isAuthenticated,
      isRejectedWithoutFee,
      isRejectedWithFee,
      isCanceled,
      stripeAvailable,
      isDeprecateRefund,
    } = this.props;

    return (
      <View style={styles.centeredContainer}>
        <View style={styles.centeredContainer}>
          <Text style={styles.transactionTypeText}>
            {this.renderHeaderText()}
            {this.renderOrderNumber()}
          </Text>
        </View>
        <View style={styles.centeredContainer}>
          <Text style={styles.transactionDate}>{generateDate(createdAt)}</Text>
        </View>
        <TransactionStatus
          authenticated={isAuthenticated}
          rejected={
            isRejectedWithoutFee || isRejectedWithFee || isDeprecateRefund
          }
          canceled={isCanceled}
          processed={stripeAvailable}
        />
      </View>
    );
  }

  render() {
    return (
      <View style={styles.middle}>
        {this.props.isPayout ? this.renderPayoutView() : this.renderSaleView()}
      </View>
    );
  }
}

StripeTransactionsRowMiddleView.propTypes = {
  stripeAvailable: PropTypes.bool.isRequired,
  createdAt: PropTypes.string.isRequired,
  orderNumber: PropTypes.string.isRequired,
  // Booleans for state
  isSale: PropTypes.bool.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  isCanceled: PropTypes.bool.isRequired,
  isRejectedWithFee: PropTypes.bool.isRequired,
  isRejectedWithoutFee: PropTypes.bool.isRequired,
  isPayout: PropTypes.bool.isRequired,
  isDeprecateRefund: PropTypes.bool.isRequired,
};

export default StripeTransactionsRowMiddleView;
