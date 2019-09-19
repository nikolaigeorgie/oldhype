import React, { Component } from 'react';
import { InteractionManager } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import connect from 'react-redux/es/connect/connect';
import { Routes } from '../../navigation/NavigationRouter/RouteActions';
import SellerDashboardScreenView from './Views';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import { refreshSellerInfo } from '../../lib/AmplifyUtils';
import { refreshTransactionLogs } from '../../redux/User/TransactionLogs/actions';
import { refreshPayoutOptions } from '../../redux/User/SellerProfiles/actions';
import {
  getListingsBySellerAndStateRaw,
  receivedSoldListing,
} from '../../redux/Inventory/Listings/actions';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import Colors from '../../themes/Colors';

class SellerDashboardScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      transactionsLoading: true,
      disabled: true,
    };

    this.segueToCashOut = this.segueToCashOut.bind(this);
    this.loadBalances = this.loadBalances.bind(this);
    this.loadTransactions = this.loadTransactions.bind(this);
    this.loadPayoutOptions = this.loadPayoutOptions.bind(this);
    this.loadData = this.loadData.bind(this);
    this.openInfoModal = this.openInfoModal.bind(this);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.loadData();
    });
  }

  async loadData() {
    const { dispatch } = this.props;
    try {
      const results = await dispatch(
        getListingsBySellerAndStateRaw({
          id: this.props.sellerProfileID,
          states: 'sold',
        }),
      );
      await dispatch(receivedSoldListing(results));
    } catch (e) {
      reportError(e);
    }

    Promise.all([
      this.loadTransactions(),
      this.loadPayoutOptions(),
      this.loadBalances(),
    ]).then(() => {
      this.setState({ disabled: false });
    });
    trackScreenView('PaymentDashboardScreen');
  }

  openInfoModal() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.transparent,
      },
    });
    Navigation.showOverlay({
      component: {
        name: Routes.SellerTierInfoModal,
      },
    });
  }

  async loadBalances() {
    const { dispatch } = this.props;
    await dispatch(refreshSellerInfo(false));
    this.setState({ balanceLoading: false });
  }

  async loadTransactions() {
    const { dispatch, userID } = this.props;
    await dispatch(refreshTransactionLogs(userID));
    this.setState({ transactionsLoading: false });
  }

  async loadPayoutOptions() {
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(refreshPayoutOptions(sellerProfileID));
  }

  segueToCashOut() {
    const { availableBalance, payoutOptions } = this.props;
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.PayoutAmountScreen,
        passProps: {
          maxPayout: availableBalance,
          payoutOptions,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  render() {
    return (
      <SellerDashboardScreenView
        componentId={this.props.componentId}
        sellerPoints={this.props.sellerPoints}
        segueToCashOut={this.segueToCashOut}
        transactions={this.props.transactions}
        transactionsLoading={this.state.transactionsLoading}
        payoutButtonDisabled={this.state.disabled}
        openInfoModal={this.openInfoModal}
      />
    );
  }
}

SellerDashboardScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  sellerProfileID: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  availableBalance: PropTypes.number.isRequired,
  sellerPoints: PropTypes.number.isRequired,
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      created_at: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  payoutOptions: PropTypes.shape({
    bank_accounts: PropTypes.arrayOf(
      PropTypes.shape({
        external_account_id: PropTypes.string.isRequired,
        last_four: PropTypes.string.isRequired,
        brand: PropTypes.string.isRequired,
        is_default: PropTypes.bool.isRequired,
      }).isRequired,
    ),
    debit_cards: PropTypes.arrayOf(
      PropTypes.shape({
        external_account_id: PropTypes.string.isRequired,
        last_four: PropTypes.string.isRequired,
        brand: PropTypes.string.isRequired,
        is_default: PropTypes.bool.isRequired,
      }).isRequired,
    ),
  }).isRequired,
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
  sellerPoints: state.user.sellerProfile.points,
  userID: state.user.data.uuid,
  transactions: state.user.transactionLogs.data.results,
  availableBalance: state.user.sellerProfile.authenticatedBalance,
  pendingBalance: state.user.sellerProfile.unauthenticatedBalance,
  payoutOptions: state.user.sellerProfile.misc.payoutOptions.data,
});

export default connect(
  mapStateToProps,
  null,
)(SellerDashboardScreen);
