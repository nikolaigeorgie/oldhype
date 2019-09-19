import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../../../themes';
import OffersHandler from '../../../../components/OffersHandler';
import OverviewButton from '../../../../components/Base/Buttons/OverviewButton';
import FeesContainer from '../../../../components/FeesContainer';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import CashAmountInput from '../../../../components/Base/TextInputs/CashAmountInput';
import PriceGraphModalButton from '../../../../components/Base/Buttons/PriceGraphModalButton';
import styles from './styles';
import PayoutAmountText from '../../../../components/Base/Text/PayoutAmountText';

const FOCUS_KEYBOARD_DELAY = 100;

class NewListingPriceScreenView extends PureComponent {
  constructor() {
    super();
    this.focusTextInput = this.focusTextInput.bind(this);
  }

  componentDidMount() {
    setTimeout(this.cashAmountInput.focus, FOCUS_KEYBOARD_DELAY);
  }

  focusTextInput() {
    NavigationActions.pop();
    if (this.cashAmountInput) {
      this.cashAmountInput.focus();
    }
  }

  renderPrice() {
    if (this.props.showPriceError) {
      return (
        <View style={styles.priceErrorContainer}>
          <Text
            style={styles.errorText}
            adjustsFontSizeToFit
            minimumFontScale={0.1}
          >
            We accept listing prices up to $10,000.
          </Text>
        </View>
      );
    }
    return <PayoutAmountText payoutAmount={this.props.payoutAmount} />;
  }

  renderHighestOffer() {
    if (this.props.highestOffer) {
      return (
        <OffersHandler
          highestOffer={this.props.highestOffer}
          onPress={() =>
            this.props.navigateToSummary(this.cashAmountInput, true)
          }
        />
      );
    }
    return <View />;
  }

  render() {
    return (
      <View style={styles.container}>
        <SettingsCustomNavBar
          title="Price"
          isWhite={false}
          leftImage={Images.backArrowIcon}
          onPressLeft={this.props.handleNavigateBack}
          textTopPadding={20}
          height={50}
          rightButton={
            <PriceGraphModalButton
              onModalHide={this.focusTextInput}
              lastSoldPrice={this.props.lastSoldPrice}
              productId={this.props.productId}
            />
          }
        />

        <View style={styles.listingAmountContainer}>
          <CashAmountInput
            isInvalid={this.props.showPriceError}
            onChange={this.props.onChangeValue}
            preloadedDraftPrice={this.props.preloadedDraftPrice}
            noDecimal
            ref={ref => {
              this.cashAmountInput = ref;
            }}
          />
        </View>
        {this.renderPrice()}
        {this.renderHighestOffer()}

        <View style={styles.feesContainer}>
          <FeesContainer
            sellerShippingCost={this.props.sellerShippingCost}
            listingFee={this.props.listingFee}
            feeAmount={this.props.feeAmount}
          />
        </View>

        <OverviewButton
          onPress={() => this.props.navigateToSummary(this.cashAmountInput)}
          height={this.props.overviewButtonHeight}
          isVisible={this.props.showOverviewButton}
        />
        <View style={{ height: this.props.keyboardAdjustHeight }} />
      </View>
    );
  }
}

NewListingPriceScreenView.propTypes = {
  onChangeValue: PropTypes.func.isRequired,
  payoutAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  highestOffer: PropTypes.number.isRequired,
  handleNavigateBack: PropTypes.func.isRequired,
  sellerShippingCost: PropTypes.number.isRequired,
  listingFee: PropTypes.string.isRequired,
  feeAmount: PropTypes.string.isRequired,
  navigateToSummary: PropTypes.func.isRequired,
  overviewButtonHeight: PropTypes.number.isRequired,
  showOverviewButton: PropTypes.bool.isRequired,
  keyboardAdjustHeight: PropTypes.number.isRequired,
  preloadedDraftPrice: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  showPriceError: PropTypes.bool.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
};

export default NewListingPriceScreenView;
