import React, { PureComponent } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import PropTypes from 'prop-types';
import { Images, Colors } from '../../../../themes';
import OverviewButton from '../../../../components/Base/Buttons/OverviewButton';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import CashAmountInput from '../../../../components/Base/TextInputs/CashAmountInput';
import PriceGraphModalButton from '../../../../components/Base/Buttons/PriceGraphModalButton';
import PayoutAmountText from '../../../../components/Base/Text/PayoutAmountText';
import styles from './styles';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import GraphModal from '../../../../components/Base/Modals/GraphModal';
import OvalButton from '../../../../components/Base/Buttons/OvalButton';
import Scaled from '../../../../themes/Scaled';

class NewListingPriceScreenView extends PureComponent {
  renderPrice() {
    if (this.props.showPriceError) {
      return (
        <Text
          style={styles.errorText}
          adjustsFontSizeToFit
          minimumFontScale={0.1}
        >
          We accept listing prices up to $100,000.
        </Text>
      );
    }
    return <PayoutAmountText payoutAmount={this.props.payoutAmount} />;
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <SettingsCustomNavBar
            title="Price"
            isWhite={false}
            leftImage={Images.backArrowIcon}
            onPressLeft={this.props.handleNavigateBack}
            textTopPadding={20}
            isPushingContentDown
            height={50}
            rightButton={
              <PriceGraphModalButton
                toggleGraphModal={this.props.toggleGraphModal}
              />
            }
          />

          <TouchableOpacity
            onPress={this.props.inputOnPress}
            style={styles.listingAmountContainer}
          >
            <CashAmountInput
              isInvalid={this.props.showPriceError}
              onChange={this.props.onChangeValue}
              preloadedDraftPrice={this.props.preloadedDraftPrice}
              noDecimal
              ref={this.props.registerCashAmountInputRef}
            />
          </TouchableOpacity>

          <View style={styles.feesContainer}>
            {this.renderPrice()}
            <View style={styles.ovalButtonsContainer}>
              <OvalButton
                onPress={() =>
                  this.props.navigateToSummary(this.props.cashAmountInput, true)
                }
                text={
                  this.props.highestOffer
                    ? `$${this.props.highestOffer}`
                    : 'N/A'
                }
                header="TOP OFFER"
                selected={false}
                backgroundColor={Colors.HLightestGray}
                width={Scaled.screen.width * 0.17}
                fontSize={Scaled.fontSize.h11}
                disabled={!this.props.highestOffer}
                isLoading={this.props.highestOfferLoading}
              />
              <OvalButton
                width={Scaled.screen.width * 0.17}
                text={
                  this.props.lowestPrice ? `$${this.props.lowestPrice}` : 'N/A'
                }
                selected={false}
                header="LOW PRICE"
                backgroundColor={Colors.HLightestGray}
                fontSize={Scaled.fontSize.h11}
                disabled={!this.props.lowestPrice}
                isLoading={this.props.lowestPriceLoading}
              />
            </View>
          </View>

          <OverviewButton
            onPress={() =>
              this.props.navigateToSummary(this.props.cashAmountInput)
            }
            height={this.props.overviewButtonHeight}
            isVisible={this.props.showOverviewButton}
          />
          <View style={{ height: this.props.keyboardAdjustHeight }} />
          <BottomPanel
            modalVisibility={this.props.priceGraphModalVisible}
            modalHeight="90%"
            disableSwipes
          >
            <GraphModal
              lastSoldPrice={this.props.lastSoldPrice}
              productId={this.props.productId}
              closeModal={this.props.closeModal}
              componentId={this.props.componentId}
            />
          </BottomPanel>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

NewListingPriceScreenView.propTypes = {
  onChangeValue: PropTypes.func.isRequired,
  payoutAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  highestOffer: PropTypes.number.isRequired,
  lowestPrice: PropTypes.number.isRequired,
  handleNavigateBack: PropTypes.func.isRequired,
  navigateToSummary: PropTypes.func.isRequired,
  overviewButtonHeight: PropTypes.number.isRequired,
  showOverviewButton: PropTypes.bool.isRequired,
  keyboardAdjustHeight: PropTypes.number.isRequired,
  preloadedDraftPrice: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  showPriceError: PropTypes.bool.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  priceGraphModalVisible: PropTypes.bool.isRequired,
  toggleGraphModal: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  inputOnPress: PropTypes.func.isRequired,
  registerCashAmountInputRef: PropTypes.func.isRequired,
  lowestPriceLoading: PropTypes.bool.isRequired,
  highestOfferLoading: PropTypes.bool.isRequired,
  cashAmountInput: PropTypes.shape({
    focus: PropTypes.func,
  }),
};

NewListingPriceScreenView.defaultProps = {
  cashAmountInput: {},
};

export default NewListingPriceScreenView;
