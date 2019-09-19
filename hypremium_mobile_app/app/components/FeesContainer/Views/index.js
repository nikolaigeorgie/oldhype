import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { roundToFixed } from '../../../lib/utils/NumberFormatter';

class FeesContainerView extends PureComponent {
  renderListingFee() {
    if (this.props.listingFee) {
      return (
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          Listing - {this.props.listingFee}%
        </Text>
      );
    }
    return <View />;
  }

  renderServiceCharge() {
    if (this.props.serviceCharge) {
      return (
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          Service Charge: {roundToFixed(this.props.serviceCharge)}
        </Text>
      );
    }
    return <View />;
  }

  renderSellerShippingCost() {
    if (this.props.sellerShippingCost) {
      return (
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          Shipping ${parseFloat(this.props.sellerShippingCost).toFixed(2)}
        </Text>
      );
    }
    return <View />;
  }

  renderFeeAmount() {
    if (this.props.feeAmount) {
      return (
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          ${this.props.feeAmount} Will be deducted from sale price
        </Text>
      );
    }
    return <View />;
  }

  render() {
    return (
      <View
        style={[
          styles.mainContainer,
          this.props.customStyle && this.props.customStyle,
        ]}
      >
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.feesHeaderText}
        >
          Fees
        </Text>
        {this.renderListingFee()}
        {this.renderSellerShippingCost()}
        {this.renderServiceCharge()}
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          Stripe Processing: {this.props.stripeFee}
        </Text>
        {this.renderFeeAmount()}
      </View>
    );
  }
}

FeesContainerView.propTypes = {
  serviceCharge: PropTypes.number.isRequired,
  sellerShippingCost: PropTypes.number.isRequired,
  listingFee: PropTypes.string.isRequired,
  feeAmount: PropTypes.string.isRequired,
  stripeFee: PropTypes.string.isRequired,
};

export default FeesContainerView;
