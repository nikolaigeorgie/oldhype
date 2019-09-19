import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BorderedButton from '../../../../Buttons/BorderedButton/index';
import OfferOrderBar from '../../../../Buttons/OfferOrderBar/index';
import PaymentSummary from '../../../../../PaymentSummary/index';
import styles from './styles';
import CashAmountInput from '../../../../TextInputs/CashAmountInput/index';

const CONTINUE_BUTTON_TOP_MIN = ifIphoneX('5%') || '3%';
const CONTINUE_BUTTON_TOP_MAX = ifIphoneX('-16.7%') || '-17%';
const OFFER_ORDER_BAR_TOP = ifIphoneX('15%') || '8%';

class PriceConfirmation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preloadedPrice: props.offerPrice,
      inFocus: false,
    };

    this.registerCashInputRef = this.registerCashInputRef.bind(this);
  }

  componentWillReceiveProps(nextProp) {
    if (nextProp.offerSelected) {
      if (this.state.inFocus) return;
      this.setState(
        {
          preloadedPrice: this.props.offerPrice,
          inFocus: true,
        },
        () => {
          if (this.cashAmountInput) {
            this.cashAmountInput.focus();
            this.cashAmountInput.reviveInput();
          }
        },
      );
    } else if (!nextProp.offerSelected) {
      this.setState(
        { preloadedPrice: this.props.productPrice, inFocus: false },
        () => {
          if (this.cashAmountInput) {
            this.cashAmountInput.reviveInput();
          }
        },
      );
    }
  }

  renderHighestOffer() {
    const { offerInputFocused } = this.props;
    if (!offerInputFocused) return;
    return (
      <View style={styles.highestOfferContainer}>
        <Text
          style={styles.highestOfferPriceText}
          adjustsFontSizeToFit
          minimumFontScale={0.1}
        >
          ${this.props.highestOffer}
          <Text style={styles.highestOfferLabelText}>
            {'  '}
            Highest Offer
          </Text>
        </Text>
      </View>
    );
  }

  registerCashInputRef(ref) {
    this.cashAmountInput = ref;
  }

  render() {
    const {
      showPriceConfirmation,
      offerInputFocused,
      onPressOrder,
      onPressOffer,
      offerSelected,
      soldOutProductSelected,
      buyNowSelected,
      showPriceError,
    } = this.props;
    return (
      <View>
        {showPriceConfirmation && (
          <View style={styles.priceConfirmationContainer}>
            {!offerInputFocused && (
              <OfferOrderBar
                onPressRight={onPressOrder}
                onPressLeft={onPressOffer}
                leftSelected={offerSelected}
                rightSelected={buyNowSelected}
                disabled={soldOutProductSelected}
                marginTop={OFFER_ORDER_BAR_TOP}
                rightText="BUY NOW"
                leftText="OFFER"
              />
            )}

            <CashAmountInput
              onChange={this.props.onChangeText}
              fontSize={50}
              noDecimal
              flex={0}
              ref={this.registerCashInputRef}
              height="15%"
              bottom={offerInputFocused ? '60%' : 0}
              editable={offerSelected}
              isInvalid={showPriceError}
              dollarFontSize={25}
              preloadedDraftPrice={this.state.preloadedPrice}
            />
            {showPriceError && (
              <View
                style={[
                  styles.priceErrorContainer,
                  { bottom: offerInputFocused ? '20%' : 0 },
                ]}
              >
                <Text
                  style={styles.errorText}
                  adjustsFontSizeToFit
                  minimumFontScale={0.1}
                >
                  We accept offer prices up to $10,000.
                </Text>
              </View>
            )}

            {this.renderHighestOffer()}
            <PaymentSummary
              inFocus={offerInputFocused}
              presentCouponModal={this.props.presentCouponModal}
            />
            <BorderedButton
              title="CONTINUE"
              onPress={this.props.continueButtonPressed}
              disabled={this.props.disabled}
              buttonStyle={[
                styles.continueButton,
                {
                  top: offerInputFocused
                    ? CONTINUE_BUTTON_TOP_MAX
                    : CONTINUE_BUTTON_TOP_MIN,
                },
              ]}
              textStyle={styles.continueText}
            />
          </View>
        )}
      </View>
    );
  }
}

PriceConfirmation.propTypes = {
  showPriceConfirmation: PropTypes.bool.isRequired,
  continueButtonPressed: PropTypes.func.isRequired,
  offerInputFocused: PropTypes.bool.isRequired,
  onChangeText: PropTypes.func.isRequired,
  offerSelected: PropTypes.bool.isRequired,
  buyNowSelected: PropTypes.bool.isRequired,
  onPressOrder: PropTypes.func.isRequired,
  onPressOffer: PropTypes.func.isRequired,
  presentCouponModal: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  soldOutProductSelected: PropTypes.bool.isRequired,
  showPriceError: PropTypes.bool.isRequired,
  offerPrice: PropTypes.string.isRequired,
  productPrice: PropTypes.string.isRequired,
  highestOffer: PropTypes.number.isRequired,
};

export default PriceConfirmation;
