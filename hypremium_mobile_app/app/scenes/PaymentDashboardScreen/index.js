import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { refreshPayoutOptions } from '../../redux/User/SellerProfiles/actions';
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
import { getTransactionLogs } from '../../redux/User/TransactionLogs/actions';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';

const CALLBACK_FOR_NAVIGATION = 500;

class PaymentDashboardScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      balanceLoading: true,
      transactionsLoading: true,
      infoModalVisible: false,
      disabled: true,
    };
    this.validCashOut = this.validCashOut.bind(this);
    this.loadBalances = this.loadBalances.bind(this);
    this.loadTransactions = this.loadTransactions.bind(this);
    this.loadPayoutOptions = this.loadPayoutOptions.bind(this);
    this.loadData = this.loadData.bind(this);
    this.popBack = this.popBack.bind(this);
  }

  componentDidMount() {
    setTimeout(this.loadData, CALLBACK_FOR_NAVIGATION);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  loadData() {
    Promise.all([
      this.loadTransactions(),
      this.loadPayoutOptions(),
      this.loadBalances(),
    ]).then(() => {
      this.setState({ disabled: false });
    });
    trackScreenView('PaymentDashboardScreen');
  }

  async loadBalances() {
    const { dispatch } = this.props;
    await dispatch(refreshSellerInfo());
    this.setState({ balanceLoading: false });
  }

  async loadTransactions() {
    const { dispatch, userID } = this.props;
    await dispatch(getTransactionLogs(userID));
    this.setState({ transactionsLoading: false });
  }

  async loadPayoutOptions() {
    const { dispatch, sellerProfileID } = this.props;
    await dispatch(refreshPayoutOptions(sellerProfileID));
  }

  validCashOut() {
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

    return (
      <View style={styles.mainContainer}>
        <CustomNavBar
          title="ACCOUNT BALANCE"
          leftImage={Images.backArrowIcon}
          onPressLeft={this.popBack}
          rightButton={this.renderIconButton()}
          onPressRight={() => this.setState({ infoModalVisible: true })}
          isWhite
          titleStyle={styles.titleStyle}
          fontWeight="700"
        />
        <AccountBalancesSwiper
          availableBalance={availableBalance / 100}
          pendingBalance={pendingBalance / 100}
          isLoading={balanceLoading}
        />
        <PaymentDashboardButton
          disabled={this.state.disabled}
          onPress={this.validCashOut}
          isGreen={availableBalance > 0}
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
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
  userID: state.user.data.uuid,
  transactions: state.user.transactionLogs.data.results,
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
