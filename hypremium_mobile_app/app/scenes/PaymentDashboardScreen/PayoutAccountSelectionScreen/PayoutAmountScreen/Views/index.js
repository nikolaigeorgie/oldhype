import React, { Component } from 'react';
import {
  Animated,
  View,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Text,
} from 'react-native';
import PropTypes from 'prop-types';
import CurrencyFormatter from 'currency-formatter';
import { Navigation } from 'react-native-navigation';
import { Images } from '../../../../../themes';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import PayoutSuccessScreen from '../../PayoutSuccessScreen';
import CashAmountInput from '../../../../../components/Base/TextInputs/CashAmountInput';
import CardInfoAndChangeButton from '../../../../../components/CardInfoAndChangeButton';
import FeesContainer from '../../../../../components/FeesContainer';
import OverviewButton from '../../../../../components/Base/Buttons/OverviewButton';
import styles from './styles';

const renderPayoutAmount = payoutAmount => {
  if (payoutAmount < 0) {
    return `$0`;
  }
  return `$${payoutAmount}`;
};

class PayoutAmountScreenView extends Component {
  render() {
    const {
      selectedCard,
      isLoading,
      priceAmount,
      payoutAmount,
      payoutIsValid,
      payoutIsSuccessful,
      onPriceChange,
      showModal,
      triggerPayout,
      keyboardIsVisible,
      buttonHeight,
      keyboardAdjustHeight,
    } = this.props;
    const { brand, lastFour, isInstantPayout } = selectedCard;

    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.mainContainer}>
          {!payoutIsSuccessful ? (
            <View style={styles.outerContainer}>
              <CustomNavBar
                title="CASH OUT"
                titleStyle={styles.titleStyle}
                leftImage={Images.backArrowIcon}
                onPressLeft={() => {
                  Keyboard.dismiss();
                  Navigation.pop(this.props.componentId);
                }}
                fontSize={12}
                fontWeight="700"
              />
              <View style={styles.spacer} />
              <TouchableOpacity
                onPress={this.props.focusInput}
                style={styles.amountContainer}
              >
                <CashAmountInput
                  onChange={onPriceChange}
                  ref={this.props.registerCashAmountInputRef}
                  isInvalid={!this.props.payoutIsValid}
                />
              </TouchableOpacity>
              <View style={styles.payoutView}>
                <Text style={styles.payoutAmountHeader}>
                  Your Payout Amount{' '}
                </Text>
                <Text style={styles.payoutAmountText}>
                  {renderPayoutAmount(payoutAmount)}
                </Text>
              </View>
              <Text style={styles.availableAmountText}>
                Current Balance{' '}
                {`${CurrencyFormatter.format(this.props.maxPayout / 100, {
                  locale: 'en-US',
                  precision: 2,
                  format: '%s%v',
                })}`}
              </Text>
              <CardInfoAndChangeButton
                brand={brand}
                lastFour={lastFour}
                showModal={showModal}
                isLoading={isLoading}
                isInstantPayout={isInstantPayout}
                payoutIsValid={payoutIsValid}
                priceAmount={priceAmount}
              />
              <View style={styles.spacer} />
              <View style={styles.feesContainer}>
                <FeesContainer
                  stripeFee={
                    isInstantPayout
                      ? `${this.props.creditCardDepositFee}%`
                      : `$${this.props.bankFee}`
                  }
                />
              </View>
              <OverviewButton
                onPress={triggerPayout}
                isVisible={payoutIsValid && keyboardIsVisible}
                height={buttonHeight}
                isLoading={isLoading}
                text="CASH OUT NOW"
              />
              <Animated.View style={{ height: keyboardAdjustHeight }} />
            </View>
          ) : (
            <PayoutSuccessScreen
              amount={payoutAmount}
              componentId={this.props.componentId}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

PayoutAmountScreenView.propTypes = {
  bankFee: PropTypes.number.isRequired,
  creditCardDepositFee: PropTypes.number.isRequired,
  selectedCard: PropTypes.shape({
    brand: PropTypes.string,
    lastFour: PropTypes.string,
    isInstantPayout: PropTypes.bool,
  }).isRequired,
  payoutIsValid: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  priceAmount: PropTypes.number.isRequired,
  payoutIsSuccessful: PropTypes.bool.isRequired,
  onPriceChange: PropTypes.func.isRequired,
  showModal: PropTypes.func.isRequired,
  payoutAmount: PropTypes.string.isRequired,
  keyboardIsVisible: PropTypes.bool.isRequired,
  triggerPayout: PropTypes.func.isRequired,
  registerCashAmountInputRef: PropTypes.func.isRequired,
  buttonHeight: PropTypes.number.isRequired,
  keyboardAdjustHeight: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  focusInput: PropTypes.func.isRequired,
  maxPayout: PropTypes.number.isRequired,
};

export default PayoutAmountScreenView;
