import React, { Component } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import StripeTransactionsRowView from '../../ListItems/StripeTransactionsRowView/index';
import styles from './styles';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader/index';
import { getTransactionLogs } from '../../../../redux/User/TransactionLogs/actions';
import Colors from '../../../../themes/Colors';
import Scaled from '../../../../themes/Scaled';

const renderItem = (item, componentId) => (
  <StripeTransactionsRowView
    key={item.id}
    item={item}
    componentId={componentId}
  />
);

class TransactionsList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      paginating: false,
    };
    this.paginateData = this.paginateData.bind(this);
  }

  async paginateData() {
    if (this.state.paginating) return;
    await this.setState({ paginating: true });
    const { dispatch, userID, transactions } = this.props;
    await dispatch(getTransactionLogs(userID, transactions.length));
    this.count = transactions.length;
    await this.setState({ paginating: false });
  }

  renderTransactions() {
    const { isLoading, transactions } = this.props;
    if (isLoading) {
      return (
        <View style={styles.animationContainer}>
          <SpinningCircleLoader isDark={false} />
        </View>
      );
    } else if (transactions.length === 0) {
      return (
        <View style={styles.noTransactionsContainer}>
          <Text style={styles.noTransactionText}>No Transactions</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={transactions}
        keyExtractor={item => `transactionsList.${item.id}`}
        renderItem={item => renderItem(item.item, this.props.componentId)}
        scrollEnabled={false}
        onEndReached={this.paginateData}
        ListFooterComponent={
          <View
            style={[
              styles.loaderContainer,
              {
                height: Scaled.screen.width * 0.1,
              },
            ]}
          >
            <ActivityIndicator
              color={Colors.white}
              animating={this.state.paginating}
            />
          </View>
        }
      />
    );
  }

  render() {
    return (
      <View style={styles.transactionsContainer}>
        <Text style={styles.orderLabel}>
          ACTIVITY ({this.props.transactions.length})
        </Text>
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
      created_at: PropTypes.string.isRequired,
    }),
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  userID: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  userID: state.user.data.uuid,
});

export default connect(
  mapStateToProps,
  null,
)(TransactionsList);
