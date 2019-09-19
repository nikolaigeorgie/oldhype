import React, { Component } from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../themes';
import styles from './styles';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import SellerTierProgress from './SellerTierProgress';
import TransactionsList from '../../../components/Base/Lists/TransactionsList';
import SellerInfoList from './SellerInfoList';
import CircularProgressWithText from '../../../components/Base/CircularProgressWithText';

class SellerDashboardScreenView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Dashboard"
          hasRightIcon
          rightIcon={Images.walletWithCash}
          rightImageStyle={styles.topRightWalletImage}
          componentId={this.props.componentId}
          handleRightButtonPress={this.props.segueToCashOut}
          rightIconDisabled={this.props.payoutButtonDisabled}
          darkMode
        />
        <ScrollView>
          <CircularProgressWithText
            sellerPoints={this.props.sellerPoints}
            label="Total Points"
          />
          <SellerTierProgress openInfoModal={this.props.openInfoModal} />
          <SellerInfoList />
          <TransactionsList
            transactions={this.props.transactions}
            isLoading={this.props.transactionsLoading}
            componentId={this.props.componentId}
          />
        </ScrollView>
      </View>
    );
  }
}

SellerDashboardScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
  segueToCashOut: PropTypes.func.isRequired,
  sellerPoints: PropTypes.number.isRequired,
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      created_at: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  transactionsLoading: PropTypes.bool.isRequired,
  payoutButtonDisabled: PropTypes.bool.isRequired,
  openInfoModal: PropTypes.func.isRequired,
};

export default SellerDashboardScreenView;
