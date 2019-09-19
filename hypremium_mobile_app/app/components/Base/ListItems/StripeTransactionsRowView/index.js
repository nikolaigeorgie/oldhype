import React, { Component } from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { Images } from '../../../../themes';
import styles from './styles';
import { safeImage } from '../../../../lib/utils/ImageUtils';
import StripeTransactionsRowRightView from './StripeTransactionsRowRightView';
import StripeTransactionsRowMiddleView from './StripeTransactionsRowMiddleView';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';

class StripeTransactionsRowView extends Component {
  constructor(props) {
    super(props);

    this.onPress = this.onPress.bind(this);
  }

  async onPress() {
    if (this.props.item.cancelled) {
      oneButtonAlert(
        'Fraud Prevented',
        'Unfortunately, the buyer of your order has been suspected of fraudulent activity. ' +
          "We've cancelled the order and re-listed your item. " +
          'We have also given you two seller points for the inconvenience. ',
        { text: 'continue' },
      );
    } else if (this.props.item.type === 'sale') {
      await Navigation.push(this.props.componentId, {
        component: {
          name: Routes.ListingSoldDetailsScreen,
          passProps: {
            data: this.props.item.listing,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }
  }

  render() {
    const {
      type,
      rejected,
      authenticated,
      cancelled: canceled,
      fee_applied: feeApplied,
      stripe_available: stripeAvailable,
      created_at: createdAt,
      order_number: orderNumber,
      refunded, // DEPRECATED, but required for older builds
    } = this.props.item;
    const IS_SALE = type === 'sale' && !rejected && !authenticated && !canceled;
    const IS_PAYOUT = type === 'payout';
    const IS_AUTH = authenticated;
    const IS_CANCELED = canceled;
    const IS_REJECTED_WITHOUT_FEE = rejected && !feeApplied;
    const IS_REJECTED_WITH_FEE = rejected && feeApplied;
    const IS_DEPRECATE_REFUND = refunded && !rejected && !canceled;

    return (
      <TouchableOpacity
        style={styles.container}
        onPress={this.onPress}
        disabled={IS_PAYOUT}
      >
        <View style={styles.leftSide}>
          <Image
            source={
              IS_PAYOUT
                ? Images.badgeLogo
                : {
                    uri: safeImage(
                      this.props.item.listing.product.photos_thumb,
                    ),
                  }
            }
            style={styles.imageLeft}
          />
        </View>
        <StripeTransactionsRowMiddleView
          stripeAvailable={stripeAvailable}
          createdAt={createdAt}
          orderNumber={orderNumber}
          // transactionState
          isAuthenticated={IS_AUTH}
          isCanceled={IS_CANCELED}
          isRejectedWithFee={IS_REJECTED_WITH_FEE}
          isRejectedWithoutFee={IS_REJECTED_WITHOUT_FEE}
          isSale={IS_SALE}
          isPayout={IS_PAYOUT}
          isDeprecateRefund={IS_DEPRECATE_REFUND}
        />
        <StripeTransactionsRowRightView
          feeAmount={this.props.item.fee_amount}
          amount={this.props.item.amount}
          // transactionState
          isAuthenticated={IS_AUTH}
          isCanceled={IS_CANCELED}
          isRejectedWithFee={IS_REJECTED_WITH_FEE}
          isRejectedWithoutFee={IS_REJECTED_WITHOUT_FEE}
          isPayout={IS_PAYOUT}
          isDeprecateRefund={IS_DEPRECATE_REFUND}
        />
      </TouchableOpacity>
    );
  }
}

StripeTransactionsRowView.propTypes = {
  item: PropTypes.shape({
    order_number: PropTypes.string.isRequired,
    amount: PropTypes.number.isRequired,
    created_at: PropTypes.string.isRequired,
    authenticated: PropTypes.bool.isRequired,
    listing: PropTypes.shape({
      order_number: PropTypes.string.isRequired,
      product: PropTypes.shape({
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      }).isRequired,
    }),
    type: PropTypes.string.isRequired,
    rejected: PropTypes.bool.isRequired,
    refunded: PropTypes.bool.isRequired,
    fee_applied: PropTypes.bool.isRequired,
    fee_amount: PropTypes.number.isRequired,
    cancelled: PropTypes.bool.isRequired,
    stripe_available: PropTypes.bool.isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default StripeTransactionsRowView;
