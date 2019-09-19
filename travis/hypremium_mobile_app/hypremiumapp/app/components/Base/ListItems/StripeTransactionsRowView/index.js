import React from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import CurrencyFormatter from 'currency-formatter';
import styles from './styles';

const currencyFormat = {
  locale: 'en-US',
  precision: 2,
  format: '%s%v',
};

const titleize = sentence => {
  if (!sentence.split) return sentence;
  const titleizeWord = string =>
    string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  const result = [];
  sentence.split(' ').forEach(w => {
    result.push(titleizeWord(w));
  });
  return result.join(' ');
};

const generateDate = dateInUTCSeconds => {
  const time = new Date(0);
  time.setUTCSeconds(dateInUTCSeconds);
  const month = time.getMonth() + 1;
  const day = time.getDate();
  const year = `${time.getFullYear()}`.substr(-2);

  return `${month}-${day}-${year}`;
};

const StripeTransactionsRowView = props => (
  <View style={styles.container}>
    <View style={styles.leftSide}>
      <Text style={styles.transactionTypeText}>
        {titleize(props.transactionType)}
      </Text>
      <Text style={styles.transactionDate}>
        {generateDate(props.transactionDate)}
      </Text>
    </View>
    <View style={styles.rightSide}>
      <Text style={styles.transactionAmountText}>
        {CurrencyFormatter.format(
          props.transactionAmount / 100,
          currencyFormat,
        )}
      </Text>
    </View>
  </View>
);

StripeTransactionsRowView.propTypes = {
  transactionType: PropTypes.string.isRequired,
  transactionDate: PropTypes.number.isRequired,
  transactionAmount: PropTypes.number.isRequired,
};

export default StripeTransactionsRowView;
