import React, { Component } from 'react';
import { View } from 'react-native';
import Swiper from 'react-native-swiper';
import PropTypes from 'prop-types';
import styles from './styles';
import BalanceView from './BalanceView';

class AccountBalancesSwiper extends Component {
  render() {
    return (
      <View style={styles.balanceContainer}>
        <Swiper
          style={styles.wrapper}
          showsButtons={false}
          dot={<View style={styles.dot} />}
          activeDot={<View style={styles.activeDot} />}
          loop={false}
          bounces
        >
          <BalanceView
            balance={this.props.totalBalance}
            headerText="Total Balance"
            isLoading={this.props.isLoading}
          />
          <BalanceView
            balance={this.props.availableBalance}
            headerText="Available Balance"
            isLoading={this.props.isLoading}
          />
          <BalanceView
            balance={this.props.pendingBalance}
            headerText="Pending Balance"
            isLoading={this.props.isLoading}
          />
        </Swiper>
      </View>
    );
  }
}

AccountBalancesSwiper.propTypes = {
  totalBalance: PropTypes.number.isRequired,
  pendingBalance: PropTypes.number.isRequired,
  availableBalance: PropTypes.number.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default AccountBalancesSwiper;
