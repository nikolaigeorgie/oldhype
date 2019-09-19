import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class PayoutAmountTextView extends PureComponent {
  render() {
    return (
      <View style={[styles.payoutAmountContainer, { top: this.props.top }]}>
        <Text
          style={styles.payoutText}
          adjustsFontSizeToFit
          minimumFontScale={0.1}
        >
          Your Payout Amount
          {'  '}
        </Text>
        <Text
          style={styles.payoutAmountText}
          adjustsFontSizeToFit
          minimumFontScale={0.1}
        >
          ${this.props.payoutAmount}
        </Text>
      </View>
    );
  }
}

PayoutAmountTextView.propTypes = {
  payoutAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
};

export default PayoutAmountTextView;
