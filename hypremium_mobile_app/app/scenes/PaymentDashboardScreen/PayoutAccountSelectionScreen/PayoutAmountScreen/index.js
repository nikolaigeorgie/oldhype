import React, { Component } from 'react';
import { Keyboard, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { triggerStripePayout } from '../../../../redux/User/SellerProfiles/actions';
import {
  errorMessageMap,
  reportError,
} from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import PayoutAmountScreenView from './Views';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { deviceKeyboardHeight } from '../../../../lib/utils/DeviceUtils';
import PayoutCardSelectionModal from '../../../../components/Base/Modals/PayoutCardSelectionModal';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { roundToFixed } from '../../../../lib/utils/NumberFormatter';
import Scaled from '../../../../themes/Scaled';

const { height } = Dimensions.get('window');

const OVERVIEW_BUTTON_DELAY = 300;
const CENTS_IN_A_DOLLAR = 100;

class PayoutAmountScreen extends Component {
  static hideModal() {
    Navigation.dismissAllModals();
  }

  constructor(props) {
    super(props);

    const selectedCard = {
      lastFour: 'No Payout Options',
      brand: '',
      externalAccountId: '',
      isInstantPayout: false,
    };

    const allPayoutOptions = [
      ...props.payoutOptions.debit_cards,
      ...props.payoutOptions.bank_accounts,
    ];
    const defaultPayoutOption = allPayoutOptions.filter(
      item => item.is_default,
    );

    if (defaultPayoutOption.length > 0) {
      selectedCard.lastFour = defaultPayoutOption[0].last_four;
      selectedCard.brand = defaultPayoutOption[0].brand;
      selectedCard.externalAccountId =
        defaultPayoutOption[0].external_account_id;
      selectedCard.isInstantPayout = true;
    }

    this.state = {
      selectedCard,
      priceAmount: 0,
      payoutIsValid: false,
      payoutIsSuccessful: false,
      payoutModalIsVisible: false,
      isLoading: false,
      keyboardIsVisible: true,
      keyboardAdjustHeight: deviceKeyboardHeight[height] || 291,
    };

    this.buttonHeight = 60;

    this.showModal = this.showModal.bind(this);
    this.cardInModalSelected = this.cardInModalSelected.bind(this);
    this.onPriceChange = this.onPriceChange.bind(this);
    this.triggerPayout = this.triggerPayout.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.registerCashAmountInputRef = this.registerCashAmountInputRef.bind(
      this,
    );
    this.renderView = this.renderView.bind(this);
    this.payoutMinusFees = this.payoutMinusFees.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
    if (this.state.price) {
      this.handlePriceChange(this.state.price);
    }
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  onPriceChange(priceAmount) {
    const { isInstantPayout } = this.state.selectedCard;

    if (
      (isInstantPayout && (priceAmount < 0.5 || priceAmount > 9999)) ||
      (!isInstantPayout && (priceAmount < 0.25 || priceAmount > 3000))
    ) {
      this.setState({ payoutIsValid: false });
    } else {
      this.setState({ payoutIsValid: true });
    }
    this.setState({ priceAmount });
  }

  // Do not remove, IDE doesn't realize this is linked to Navigation
  componentDidAppear() {
    if (!this.cashAmountInput) return;
    this.cashAmountInput.focus();
  }

  keyboardWillShow() {
    setTimeout(
      () => this.setState({ keyboardIsVisible: true }),
      OVERVIEW_BUTTON_DELAY,
    );
  }

  keyboardWillHide() {
    this.setState({ keyboardIsVisible: false });
  }

  payoutMinusFees(amount, isInstant) {
    const { bankFee, creditCardDepositFee } = this.props;
    const amountToCashOut = isInstant
      ? amount - (amount * creditCardDepositFee) / 100
      : amount - bankFee;
    return roundToFixed(amountToCashOut);
  }

  async triggerPayout() {
    const {
      payoutIsValid,
      priceAmount,
      selectedCard: externalAccountId,
    } = this.state;
    const { maxPayout } = this.props;

    if (!externalAccountId) {
      oneButtonAlert(
        'Add Payout Option',
        'Please select or add a payout option to withdraw.',
        { text: 'OK', onPress: () => {} },
      );
    } else if (payoutIsValid && priceAmount <= maxPayout / 100) {
      this.setState({ isLoading: true });
      const {
        selectedCard: { externalAccountId: destination },
      } = this.state;
      const { dispatch, sellerProfileID } = this.props;

      const amount = parseInt(
        roundToFixed(priceAmount * CENTS_IN_A_DOLLAR),
        10,
      );

      const params = {
        amount,
        destination,
        currency: 'usd',
      };

      try {
        await dispatch(triggerStripePayout(params, sellerProfileID));
        this.setState({ payoutIsSuccessful: true });
      } catch (e) {
        await this.setState({ keyboardIsVisible: false });
        const errorMessage = reportError(e);
        let messageToShow = 'Something went wrong. Please try again.';
        if (
          errorMessage &&
          errorMessage.code &&
          errorMessageMap.stripeErrors[errorMessage.code]
        ) {
          messageToShow = errorMessageMap.stripeErrors[errorMessage.code];
        }
        oneButtonAlert('Failed to Withdraw', messageToShow, {
          text: 'continue',
          onPress: () => this.setState({ keyboardIsVisible: true }),
        });
        this.setState({ isLoading: false });
      }
    } else {
      oneButtonAlert(
        'Insufficient Funds',
        'You do not have sufficient funds for this payout.',
        { text: 'OK', onPress: () => {} },
      );
    }
  }

  cardInModalSelected(selectedCard) {
    this.setState({ selectedCard });
  }

  showModal() {
    // TODO SHOW MODAL FOR PAYOUT OPTIONS
    Navigation.showModal({
      stack: {
        children: [
          {
            component: {
              name: Routes.PayoutOptionsDashboard,
              passProps: {
                renderView: this.renderView,
              },
            },
          },
        ],
      },
    });
  }

  registerCashAmountInputRef(ref) {
    this.cashAmountInput = ref;
  }

  focusInput() {
    this.cashAmountInput.focus();
  }

  renderView() {
    return (
      <PayoutCardSelectionModal
        closeModal={PayoutAmountScreen.hideModal}
        modalIsVisible
        onCardPress={this.cardInModalSelected}
        selectedCard={this.state.selectedCard}
      />
    );
  }

  render() {
    return (
      <PayoutAmountScreenView
        bankFee={this.props.bankFee}
        creditCardDepositFee={this.props.creditCardDepositFee}
        selectedCard={this.state.selectedCard}
        isLoading={this.state.isLoading}
        priceAmount={this.state.priceAmount}
        componentId={this.props.componentId}
        payoutAmount={this.payoutMinusFees(
          this.state.priceAmount,
          this.state.selectedCard.isInstantPayout,
        )}
        payoutIsValid={this.state.payoutIsValid}
        payoutIsSuccessful={this.state.payoutIsSuccessful}
        onPriceChange={this.onPriceChange}
        payoutModalIsVisible={this.state.payoutModalIsVisible}
        showModal={this.showModal}
        hideModal={PayoutAmountScreen.hideModal}
        triggerPayout={this.triggerPayout}
        keyboardIsVisible={this.state.keyboardIsVisible}
        cardInModalSelected={this.cardInModalSelected}
        registerCashAmountInputRef={this.registerCashAmountInputRef}
        buttonHeight={this.buttonHeight}
        focusInput={this.focusInput}
        keyboardAdjustHeight={this.state.keyboardAdjustHeight}
        maxPayout={this.props.maxPayout}
      />
    );
  }
}

PayoutAmountScreen.propTypes = {
  bankFee: PropTypes.number.isRequired,
  creditCardDepositFee: PropTypes.number.isRequired,
  maxPayout: PropTypes.number.isRequired,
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
  dispatch: PropTypes.func.isRequired,
  sellerProfileID: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  bankFee: state.static.snippets.fees.stripeDepositBankFlatFee / 100,
  creditCardDepositFee:
    state.static.snippets.fees.stripeDepositCardPercentFee * 100,
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PayoutAmountScreen);
