import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import stripe from 'tipsi-stripe';
import connect from 'react-redux/es/connect/connect';
import { Navigation } from 'react-native-navigation';
import { LayoutAnimation, Keyboard, Alert, Animated } from 'react-native';
import { normalAnimation } from '../../lib/utils/AnimationUtils';
import AppConfig from '../../config/AppConfig';
import WalletScreenView from './Views';
import Scaled from '../../themes/Scaled';
import Colors from '../../themes/Colors';
import { addCard, refreshCreditCards } from '../../redux/User/Data/actions';

const CARD_INDEX = 0;

class WalletScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
      cardInfo: {
        fullName: '',
        number: '',
        cvc: '',
        expMonth: 0,
        expYear: 0,
      },
      billingAddress: {
        addressOne: '',
        addressTwo: '',
        state: '',
        city: '',
        zip: '',
        country: '',
      },
      savingCardIsLoading: false,
    };

    this.top = new Animated.Value(Scaled.screen.height);
    stripe.setOptions({
      publishableKey: AppConfig.publishableKey,
      merchantId: AppConfig.merchantId,
    });

    this.registerPagingViewRef = this.registerPagingViewRef.bind(this);
    this.updateIndex = this.updateIndex.bind(this);
    this.goBack = this.goBack.bind(this);
    this.inputAccessoryOnPress = this.inputAccessoryOnPress.bind(this);
    this.handleCreditCardUpdate = this.handleCreditCardUpdate.bind(this);
    this.handleBillingAddressUpdate = this.handleBillingAddressUpdate.bind(
      this,
    );
    Navigation.events().bindComponent(this);
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(normalAnimation);
  }

  registerPagingViewRef(ref) {
    this.horizontalPagingView = ref;
  }

  updateIndex(currentIndex) {
    this.setState({ currentIndex });
  }

  componentDidAppear() {
    Animated.timing(this.top, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }

  goBack(forceClose = false) {
    const CLOSE_ANIMATION_TIME = 300;

    if (forceClose === true || this.state.currentIndex === CARD_INDEX) {
      // dismisses Modal
      Animated.timing(this.top, {
        toValue: Scaled.screen.height,
        useNativeDriver: true,
      }).start();
      setTimeout(() => {
        Navigation.dismissOverlay(this.props.componentId);
        Navigation.setDefaultOptions({
          topBar: {
            visible: false,
          },
          layout: {
            backgroundColor: Colors.white,
          },
        });
      }, CLOSE_ANIMATION_TIME);
    } else {
      Keyboard.dismiss();
      this.horizontalPagingView.scrollToPrev();
    }
  }

  inputAccessoryOnPress() {
    if (this.state.currentIndex === CARD_INDEX) {
      this.horizontalPagingView.scrollToNext();
      Keyboard.dismiss();
    } else {
      this.handleCreatingCard();
    }
  }

  handleCreditCardUpdate(cardInfo) {
    this.setState({ cardInfo });
  }

  handleBillingAddressUpdate(billingAddress) {
    this.setState({ billingAddress });
  }

  async handleCreatingCard() {
    const {
      addressOne: addressLine1,
      addressTwo: addressLine2,
      city: addressCity,
      state: addressState,
      zip: addressZip,
      country: addressCountry,
    } = this.state.billingAddress;
    const {
      number,
      expMonth,
      expYear,
      cvc,
      fullName: name,
    } = this.state.cardInfo;

    const params = {
      number,
      expMonth: +expMonth,
      expYear: +expYear,
      cvc,
      name,
      currency: 'usd',
      addressLine1,
      addressLine2,
      addressCity,
      addressState,
      addressCountry,
      addressZip,
    };

    try {
      this.setState({ savingCardIsLoading: true });
      const { dispatch, email, uuid, callbackForSignUp } = this.props;
      const token = await stripe.createTokenWithCard(params);
      await dispatch(addCard(email, token.tokenId, uuid));
      await dispatch(refreshCreditCards(uuid));

      this.goBack(true);
      if (callbackForSignUp) {
        callbackForSignUp(number.slice(0, 2), number.slice(-4));
      }
    } catch (e) {
      Alert.alert(
        'Sorry',
        'Something went wrong when adding your card. Please ensure all fields are correct.',
        [{ text: 'OK' }],
      );
    }

    this.setState({ savingCardIsLoading: false });
  }

  render() {
    return (
      <WalletScreenView
        registerPagingViewRef={this.registerPagingViewRef}
        updateIndex={this.updateIndex}
        top={this.top}
        goBack={this.goBack}
        inputAccessoryOnPress={this.inputAccessoryOnPress}
        handleCreditCardUpdate={this.handleCreditCardUpdate}
        handleBillingAddressUpdate={this.handleBillingAddressUpdate}
        savingCardIsLoading={this.state.savingCardIsLoading}
      />
    );
  }
}

WalletScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  uuid: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  callbackForSignUp: PropTypes.func,
};

WalletScreen.defaultProps = {
  callbackForSignUp: null,
};

const mapStateToProps = state => ({
  email: state.user.data.email,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(WalletScreen);
