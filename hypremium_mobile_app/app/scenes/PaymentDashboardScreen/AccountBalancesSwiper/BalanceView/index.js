import React, { Component } from 'react';
import { Text, View } from 'react-native';
import CurrencyFormatter from 'currency-formatter';
import PropTypes from 'prop-types';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader';
import styles from './styles';

class BalanceView extends Component {
  renderBalance() {
    return this.props.isLoading ? (
      <View style={styles.lottieAnimationContainer}>
        <SpinningCircleLoader />
      </View>
    ) : (
      <View style={styles.balanceContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.dollarSign}>$</Text>
          <Text style={styles.amountText}>
            {CurrencyFormatter.format(this.props.balance, {
              locale: 'en-US',
              precision: 2,
              format: {
                pos: '%v', // %s is the symbol and %v is the value
                neg: '(%v)',
                zero: '%v',
              },
            })}
          </Text>
        </View>
        <Text style={styles.balanceText}>{this.props.headerText}</Text>
      </View>
    );
  }
  render() {
    return (
      <View style={styles.swipeCardContainer}>{this.renderBalance()}</View>
    );
  }
}

BalanceView.propTypes = {
  balance: PropTypes.number.isRequired,
  headerText: PropTypes.string.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default BalanceView;
