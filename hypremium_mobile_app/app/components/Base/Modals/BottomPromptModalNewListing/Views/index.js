import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Images, Colors, Scaled } from '../../../../../themes';
import styles from './styles';
import BottomPanel from '../../BottomPanel';
import ColorFilledButton from '../../../Buttons/ColorFilledButton';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';
import GreenCheckAnimation from '../../../../Lottie/GreenCheckAnimation';
import { humanizeSize } from '../../../../../lib/utils/ListingUtils';

class BottomPromptModalNewListingView extends Component {
  static renderIsLoading() {
    return (
      <View style={styles.loadingContainer}>
        <SpinningCircleLoader isDark />
      </View>
    );
  }

  renderConfirmationView() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>{`${this.props.operationText}`}</Text>
        </View>
        <View style={styles.ItemInformationContainer}>
          <View style={styles.informationImage}>
            <Image
              source={{
                uri: this.props.productPhoto,
              }}
              style={styles.productPhoto}
              resizeMode="contain"
            />
          </View>
          <View style={styles.informationTextContainer}>
            <Text
              style={styles.titleText}
              numberOfLines={2}
              adjustsFontSizeToFit
            >
              {this.props.productTitle}
            </Text>
            <Text style={styles.sizeText}>{humanizeSize(this.props.size)}</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text
              style={styles.priceText}
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              ${this.props.priceAmount}
            </Text>
          </View>
        </View>
        <View style={styles.pricingInformationContainer}>
          <View style={styles.logoContainer}>
            <Image
              source={Images.logoSquare}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.labelContainer}>
            <Text style={styles.feeLabelText}>Listing Fee</Text>
            <Text style={styles.feeLabelText}>Processing Fee</Text>
            <Text style={styles.feeLabelText}>Shipping Fee</Text>
            <Text style={styles.feeLabelTextDark}>Payout Amount</Text>
          </View>
          <View style={styles.priceBreakdownContainer}>
            <Text style={styles.feeLabelText}>${this.props.hypremiumFee}</Text>
            <Text style={styles.feeLabelText}>{`${
              this.props.stripePercentFee
            }% + $${this.props.stripeFlatFee}`}</Text>
            <Text style={styles.feeLabelText}>
              ${this.props.sellerShippingFee}
            </Text>
            <Text style={styles.feeLabelTextDark}>
              ${this.props.payoutAmount}
            </Text>
          </View>
        </View>
        <View style={styles.bottomButtonContainer}>
          <Text style={styles.finePrintText}>{this.props.acceptBlurb}</Text>
          <ColorFilledButton
            title={this.props.confirmationText}
            onPress={this.props.onPressButton}
            fontSize={Scaled.fontSize.h9}
            backgroundColor={Colors.green}
            maxWidth="80%"
            hasMaxWidth
          />
        </View>
      </View>
    );
  }

  static renderModalSucceededOperation() {
    return (
      <View style={styles.outcomeContainer}>
        <Text style={styles.outcomeText}>Success</Text>
        <GreenCheckAnimation />
      </View>
    );
  }

  renderModalFailedOperation() {
    return (
      <View style={styles.outcomeContainer}>
        <Text style={styles.outcomeText}>Error</Text>
        <View style={styles.failureContainer}>
          <Image
            source={Images.redXIcon}
            style={styles.redXImage}
            resizeMode="contain"
          />
          <Text style={styles.failureText}>{this.props.errorStatus}</Text>
        </View>
      </View>
    );
  }

  renderView() {
    if (this.props.isLoading) {
      return BottomPromptModalNewListingView.renderIsLoading();
    } else if (this.props.modalSucceededOperation) {
      return BottomPromptModalNewListingView.renderModalSucceededOperation();
    } else if (this.props.modalFailedOperation) {
      return this.renderModalFailedOperation();
    }
    return this.renderConfirmationView();
  }

  render() {
    return (
      <BottomPanel
        modalVisibility={this.props.bottomModalIsVisible}
        modalHeight={ifIphoneX('50%') || '60%'}
        closeModal={this.props.closeModal}
      >
        {this.renderView()}
      </BottomPanel>
    );
  }
}

BottomPromptModalNewListingView.propTypes = {
  bottomModalIsVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onPressButton: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  modalSucceededOperation: PropTypes.bool.isRequired,
  modalFailedOperation: PropTypes.bool.isRequired,
  productPhoto: PropTypes.string.isRequired,
  productTitle: PropTypes.string.isRequired,
  priceAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  hypremiumFee: PropTypes.string.isRequired,
  stripeFlatFee: PropTypes.string.isRequired,
  stripePercentFee: PropTypes.string.isRequired,
  sellerShippingFee: PropTypes.string.isRequired,
  payoutAmount: PropTypes.string.isRequired,
  size: PropTypes.string.isRequired,
  operationText: PropTypes.string.isRequired,
  acceptBlurb: PropTypes.string.isRequired,
  confirmationText: PropTypes.string.isRequired,
  errorStatus: PropTypes.string.isRequired,
};

export default BottomPromptModalNewListingView;
