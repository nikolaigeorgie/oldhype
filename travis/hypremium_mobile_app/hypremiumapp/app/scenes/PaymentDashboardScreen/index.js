import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import {
  refreshTransactions,
  refreshPayoutOptions,
} from '../../redux/User/SellerProfiles/actions';
import PaymentDashboardButton from '../../components/PaymentDashboardButton';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import AccountBalancesSwiper from './AccountBalancesSwiper';
import TransactionsList from '../../components/Base/Lists/TransactionsList';
import InfoButtonSwiperModal from '../../components/Base/Modals/InfoButtonSwiperModal';
import { Images } from '../../themes';
import Fixtures from '../../lib/utils/Fixtures';
import styles from './styles';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import { refreshSellerInfo } from '../../lib/AmplifyUtils';

const CALLBACK_FOR_NAVIGATION = 500;

class PaymentDashboardScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      balanceLoading: true,
      transactionsLoading: true,
      infoModalVisible: false,
    };
    this.validCashOut = this.validCashOut.bind(this);
    this.loadBalances = this.loadBalances.bind(this);
    this.loadTransactions = this.loadTransactions.bind(this);
    this.loadPayoutOptions = this.loadPayoutOptions.bind(this);
    this.loadData = this.loadData.bind(this);
  }

  componentDidMount() {
    setTimeout(this.loadData, CALLBACK_FOR_NAVIGATION);
  }

  loadData() {
    this.loadBalances();
    this.loadTransactions();
    this.loadPayoutOptions();
    trackScreenView('PaymentDashboardScreen');
  }

  async loadBalances() {
    const { dispatch } = this.props;
    await dispatch(refreshSellerInfo());
    this.setState({ balanceLoading: false });
  }

  async loadTransactions() {
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(refreshTransactions(sellerProfileID));
    this.setState({ transactionsLoading: false });
  }

  async loadPayoutOptions() {
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(refreshPayoutOptions(sellerProfileID));
  }

  validCashOut() {
    const { availableBalance, payoutOptions } = this.props;
    NavigationActions.payoutAmountScreen({
      maxPayout: availableBalance,
      payoutOptions,
    });
  }

  renderIconButton() {
    const pageData = Fixtures.getStripePayoutInformation();

    return (
      <InfoButtonSwiperModal
        isVisible={this.state.infoModalVisible}
        toggleModal={() =>
          this.setState({
            infoModalVisible: !this.state.infoModalVisible,
          })
        }
        pageInformation={pageData}
      />
    );
  }

  render() {
    const { availableBalance, pendingBalance, transactions } = this.props;
    const { transactionsLoading, balanceLoading } = this.state;
    const totalBalance = (availableBalance + pendingBalance) / 100;

    return (
      <View style={styles.mainContainer}>
        <CustomNavBar
          title="ACCOUNT BALANCE"
          leftImage={Images.backArrowIcon}
          onPressLeft={NavigationActions.pop}
          rightButton={this.renderIconButton()}
          onPressRight={() => this.setState({ infoModalVisible: true })}
          isWhite
          titleStyle={styles.titleStyle}
          fontWeight="700"
        />
        <AccountBalancesSwiper
          totalBalance={(availableBalance + pendingBalance) / 100}
          availableBalance={availableBalance / 100}
          pendingBalance={pendingBalance / 100}
          isLoading={balanceLoading}
        />
        <PaymentDashboardButton
          onPress={this.validCashOut}
          isGreen={totalBalance > 0}
          zIndex={1}
          title="Cash Out Now"
          shadow
        />
        <TransactionsList
          transactions={transactions}
          isLoading={transactionsLoading}
        />
      </View>
    );
  }
}

PaymentDashboardScreen.propTypes = {
  sellerProfileID: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  availableBalance: PropTypes.number.isRequired,
  pendingBalance: PropTypes.number.isRequired,
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      amount: PropTypes.number.isRequired,
      type: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      available_on: PropTypes.number.isRequired,
      fee: PropTypes.number.isRequired,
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
  transactions: state.user.sellerProfile.misc.stripeTransactions.data,
  availableBalance: state.user.sellerProfile.authenticatedBalance,
  pendingBalance: state.user.sellerProfile.unauthenticatedBalance,
  payoutOptions: state.user.sellerProfile.misc.payoutOptions.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PaymentDashboardScreen);
