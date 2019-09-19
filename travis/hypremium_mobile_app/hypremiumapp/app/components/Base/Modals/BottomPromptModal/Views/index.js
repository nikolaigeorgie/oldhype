import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import { Images, Colors, Scaled } from '../../../../../themes';
import styles from './styles';
import BottomPanel from '../../BottomPanel';
import ColorFilledButton from '../../../Buttons/ColorFilledButton';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';
import GreenCheckAnimation from '../../../../Lottie/GreenCheckAnimation';
import { humanizeSize } from '../../../../../lib/utils/ListingUtils';

const acceptBlurb =
  'Once you accept, you are confirming you have the product in hand and are ready to ship within 48 hours.';
const rejectBlurb = 'Are you sure you want to reject this offer?';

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
            {this.props.confirmationView ? 'Accept' : 'Reject'} Offer
          </Text>
        </View>
        <View style={styles.ItemInformationContainer}>
          <View style={styles.informationImage}>
            <Image
              source={{
                uri: this.props.item.product.photos_thumb[0],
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
              ${this.props.offerAmount}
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
            <Text style={styles.feeLabelText}>OFFER</Text>
            <Text style={styles.feeLabelText}>FEE</Text>
            <Text style={styles.feeLabelTextDark}>TOTAL</Text>
          </View>
          <View style={styles.priceBreakdownContainer}>
            <Text style={styles.feeLabelText}>${this.props.offerAmount}</Text>
            <Text style={styles.feeLabelText}>
              ${this.props.feesAmount.toFixed(2)}
            </Text>
            <Text style={styles.feeLabelTextDark}>
              ${(this.props.offerAmount - this.props.feesAmount).toFixed(2)}
            </Text>
          </View>
        </View>
        <View style={styles.bottomButtonContainer}>
          <Text style={styles.finePrintText}>
            {this.props.confirmationView ? acceptBlurb : rejectBlurb}
          </Text>
          <ColorFilledButton
            title={this.props.confirmationView ? 'ACCEPT' : 'REJECT'}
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

  renderModalSucceededOperation() {
    return (
      <View style={styles.outcomeContainer}>
        <Text style={styles.outcomeText}>Success</Text>
        <GreenCheckAnimation />
      </View>
    );
  }

  renderView() {
    if (this.props.isLoading) {
      return BottomPromptModalView.renderIsLoading();
    } else if (this.props.modalSucceededOperation) {
      return this.renderModalSucceededOperation();
    }

    return this.renderConfirmationView();
  }

  render() {
    return (
      <BottomPanel
        modalVisibility={this.props.bottomModalIsVisible}
        modalHeight="50%"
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
  item: PropTypes.shape({
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
  }).isRequired,
  productTitle: PropTypes.string.isRequired,
  offerAmount: PropTypes.number.isRequired,
  feesAmount: PropTypes.number.isRequired,
  size: PropTypes.string.isRequired,
};

export default BottomPromptModalView;
