import React, { Component } from 'react';
import { Animated, View, Keyboard } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import PayoutSuccessScreen from '../../PayoutSuccessScreen';
import CashAmountInput from '../../../../../components/Base/TextInputs/CashAmountInput';
import CardInfoAndChangeButton from '../../../../../components/CardInfoAndChangeButton';
import FeesContainer from '../../../../../components/FeesContainer';
import OverviewButton from '../../../../../components/Base/Buttons/OverviewButton';
import styles from './styles';

class PayoutAmountScreenView extends Component {
  constructor(props) {
    super(props);
    this.registerInputRef = this.registerInputRef.bind(this);
  }
  componentDidMount() {
    this.cashAmountInput.focus();
  }

  registerInputRef(ref) {
    this.cashAmountInput = ref;
  }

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
      onRef,
      buttonHeight,
      keyboardAdjustHeight,
    } = this.props;
    const { brand, lastFour, isInstantPayout } = selectedCard;

    return (
      <View style={styles.mainContainer}>
        {!payoutIsSuccessful ? (
          <View style={styles.outerContainer}>
            <CustomNavBar
              title="CASH OUT"
              titleStyle={styles.titleStyle}
              leftImage={Images.backArrowIcon}
              onPressLeft={() => {
                Keyboard.dismiss();
                NavigationActions.pop();
              }}
              fontSize={12}
              fontWeight="700"
            />
            <View style={styles.spacer} />
            <View style={styles.amountContainer}>
              <CashAmountInput
                onChange={onPriceChange}
                // isInstantPayout={isInstantPayout} TODO: Find out what this is supposed to do
                // isPayoutScreen                    TODO: This too
                onRef={onRef}
                ref={this.registerInputRef}
              />
              <CardInfoAndChangeButton
                brand={brand}
                lastFour={lastFour}
                showModal={showModal}
                isLoading={isLoading}
                isInstantPayout={isInstantPayout}
                payoutIsValid={payoutIsValid}
                priceAmount={priceAmount}
              />
            </View>
            <View style={styles.spacer} />
            <View style={styles.feesContainer}>
              <FeesContainer />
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
          <PayoutSuccessScreen amount={payoutAmount} />
        )}
      </View>
    );
  }
}

PayoutAmountScreenView.propTypes = {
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
  onRef: PropTypes.func.isRequired,
  buttonHeight: PropTypes.number.isRequired,
  keyboardAdjustHeight: PropTypes.number.isRequired,
};

export default PayoutAmountScreenView;
