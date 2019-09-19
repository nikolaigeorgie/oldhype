import React, { Component } from 'react';
import { View, FlatList, Text } from 'react-native';
import PropTypes from 'prop-types';
import StripeTransactionsRowView from '../../ListItems/StripeTransactionsRowView/index';
import styles from './styles';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader/index';

const renderItem = item => (
  <StripeTransactionsRowView
    key={item.id}
    transactionType={item.type}
    transactionAmount={item.amount}
    transactionDate={item.created}
  />
);

class TransactionsList extends Component {
  renderTransactions() {
    const { isLoading, transactions } = this.props;
    if (isLoading) {
      return (
        <View style={styles.animationContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    } else if (transactions.length === 0) {
      return (
        <View style={styles.noTransactionsContainer}>
          <View style={styles.noResultsContainer}>
            <Text style={styles.noTransactionText}>No Transactions</Text>
          </View>
        </View>
      );
    }

    return (
      <FlatList
        data={transactions}
        keyExtractor={item => `transactionsList.${item.id}`}
        renderItem={item => renderItem(item.item)}
      />
    );
  }

  render() {
    return (
      <View style={styles.transactionsContainer}>
        {this.renderTransactions()}
      </View>
    );
  }
}

TransactionsList.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      type: PropTypes.string,
      amount: PropTypes.number,
      created: PropTypes.string,
    }),
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default TransactionsList;
