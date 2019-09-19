import React, { Component } from 'react';
import { Keyboard, Dimensions } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { triggerStripePayout } from '../../../../redux/User/SellerProfiles/actions';
import { reportError } from '../../../../redux/Errors/actions';
import PayoutAmountScreenView from './Views';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { deviceKeyboardHeight } from '../../../../lib/utils/DeviceUtils';
import PayoutCardSelectionModal from '../../../../components/Base/Modals/PayoutCardSelectionModal';

const payoutMinusFees = (amount, isInstant) => {
  const REGULAR_FEE = 0.25;
  const INSTANT_FEE_PERCENT = 0.015;
  const amountToCashOut = isInstant
    ? amount - amount * INSTANT_FEE_PERCENT
    : amount - REGULAR_FEE;

  return amountToCashOut.toFixed(2);
};

const hideModal = () => {
  NavigationActions.pop();
};

const { height } = Dimensions.get('window');

const OVERVIEW_BUTTON_DELAY = 300;

class PayoutAmountScreen extends Component {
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

    this.buttonHeight = 50;

    this.showModal = this.showModal.bind(this);
    this.cardInModalSelected = this.cardInModalSelected.bind(this);
    this.onPriceChange = this.onPriceChange.bind(this);
    this.triggerPayout = this.triggerPayout.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.renderView = this.renderView.bind(this);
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

  keyboardWillShow() {
    setTimeout(
      () => this.setState({ keyboardIsVisible: true }),
      OVERVIEW_BUTTON_DELAY,
    );
  }

  keyboardWillHide() {
    this.setState({ keyboardIsVisible: false });
  }

  async triggerPayout() {
    const { payoutIsValid, priceAmount } = this.state;
    const { maxPayout } = this.props;

    if (payoutIsValid && priceAmount <= maxPayout) {
      this.setState({ isLoading: true });
      const {
        selectedCard: { isInstantPayout },
        externalAccountId: destination,
      } = this.state;
      const { dispatch, sellerProfileID } = this.props;
      // payout amount in cents
      const amount = +payoutMinusFees(priceAmount, isInstantPayout) * 100;
      const params = {
        amount,
        destination,
        currency: 'usd',
      };

      try {
        await dispatch(triggerStripePayout(params, sellerProfileID));
        this.setState({ payoutIsSuccessful: true });
      } catch (e) {
        await dispatch(
          reportError('There was a problem withdrawing your funds.'),
        );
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
    NavigationActions.push('PayoutOptionsDashboard', {
      renderView: this.renderView,
    });
  }

  renderView() {
    return (
      <PayoutCardSelectionModal
        closeModal={hideModal}
        modalIsVisible
        onCardPress={this.cardInModalSelected}
        selectedCard={this.state.selectedCard}
      />
    );
  }

  render() {
    return (
      <PayoutAmountScreenView
        selectedCard={this.state.selectedCard}
        isLoading={this.state.isLoading}
        priceAmount={this.state.priceAmount}
        payoutAmount={payoutMinusFees(
          this.state.priceAmount,
          this.state.selectedCard.isInstantPayout,
        )}
        payoutIsValid={this.state.payoutIsValid}
        payoutIsSuccessful={this.state.payoutIsSuccessful}
        onPriceChange={this.onPriceChange}
        payoutModalIsVisible={this.state.payoutModalIsVisible}
        showModal={this.showModal}
        hideModal={hideModal}
        triggerPayout={this.triggerPayout}
        keyboardIsVisible={this.state.keyboardIsVisible}
        cardInModalSelected={this.cardInModalSelected}
        onRef={cashOutInput => {
          this.cashOutInput = cashOutInput;
        }}
        buttonHeight={this.buttonHeight}
        keyboardAdjustHeight={this.state.keyboardAdjustHeight}
      />
    );
  }
}

PayoutAmountScreen.propTypes = {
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
};

const mapStateToProps = state => ({
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PayoutAmountScreen);
