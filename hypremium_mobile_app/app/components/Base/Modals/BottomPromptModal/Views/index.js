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
import WhiteButton from '../../../Buttons/WhiteButton';
import { roundToFixed } from '../../../../../lib/utils/NumberFormatter';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

class BottomPromptModalView extends Component {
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
          <Text style={styles.headerText}>
            {this.props.confirmationView ? this.props.headerText : 'Reject '}
            {this.props.operationText}
          </Text>
        </View>
        <View style={styles.ItemInformationContainer}>
          <View style={styles.informationImage}>
            <Image
              source={{
                uri: safeImage(this.props.item.product.photos_thumb),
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
            <Text style={styles.feeLabelText}>{this.props.operationText}</Text>
            <Text style={styles.feeLabelText}>
              {this.props.isCheckout ? 'Shipping Fee' : 'Fee'}
            </Text>
            {this.props.isCheckout && (
              <Text style={styles.feeLabelText}>Authentication</Text>
            )}

            <Text style={styles.feeLabelTextDark}>Total</Text>
          </View>
          <View style={styles.priceBreakdownContainer}>
            <Text style={styles.feeLabelText}>${this.props.priceAmount}</Text>
            <Text style={styles.feeLabelText}>
              ${roundToFixed(this.props.feesAmount)}
            </Text>
            {this.props.isCheckout && (
              <Text style={[styles.feeLabelText, { color: Colors.green }]}>
                FREE
              </Text>
            )}

            <Text style={styles.feeLabelTextDark}>
              ${this.props.totalAmount}
            </Text>
          </View>
        </View>
        <View style={styles.bottomButtonContainer}>
          <Text style={styles.finePrintText}>
            {this.props.confirmationView
              ? this.props.acceptBlurb
              : this.props.rejectBlurb}
          </Text>
          <ColorFilledButton
            title={
              this.props.confirmationView
                ? this.props.confirmationText
                : 'Reject'
            }
            onPress={this.props.onPressButton}
            fontSize={Scaled.fontSize.h9}
            backgroundColor={
              this.props.confirmationView ? Colors.green : Colors.red
            }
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
          {this.props.isCheckout && (
            <WhiteButton
              text={this.props.errorButtonText}
              onPress={this.props.errorButtonOnPress}
            />
          )}
        </View>
      </View>
    );
  }

  renderView() {
    if (this.props.isLoading) {
      return BottomPromptModalView.renderIsLoading();
    } else if (this.props.modalSucceededOperation) {
      return BottomPromptModalView.renderModalSucceededOperation();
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
        disableSwipes={this.props.disableSwipes}
        closeModal={this.props.closeModal}
      >
        {this.renderView()}
      </BottomPanel>
    );
  }
}

BottomPromptModalView.propTypes = {
  bottomModalIsVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onPressButton: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  confirmationView: PropTypes.bool.isRequired,
  modalSucceededOperation: PropTypes.bool.isRequired,
  modalFailedOperation: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
  }).isRequired,
  productTitle: PropTypes.string.isRequired,
  priceAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  totalAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  feesAmount: PropTypes.string.isRequired,
  size: PropTypes.string.isRequired,
  operationText: PropTypes.string.isRequired,
  acceptBlurb: PropTypes.string.isRequired,
  rejectBlurb: PropTypes.string.isRequired,
  isCheckout: PropTypes.bool.isRequired,
  confirmationText: PropTypes.string.isRequired,
  errorStatus: PropTypes.string.isRequired,
  errorButtonOnPress: PropTypes.func.isRequired,
  errorButtonText: PropTypes.string.isRequired,
  disableSwipes: PropTypes.bool.isRequired,
  headerText: PropTypes.string.isRequired,
};

export default BottomPromptModalView;
