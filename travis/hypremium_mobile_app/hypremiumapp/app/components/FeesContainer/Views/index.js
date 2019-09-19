import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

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
          ${this.props.feeAmount} Will be Deducted from sale price
        </Text>
      );
    }
    return <View />;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.feesHeaderText}
        >
          Fees
        </Text>
        {this.renderListingFee()}
        {this.renderSellerShippingCost()}
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.otherInfoText}
        >
          Stripe Processing 2.9% + $2.30
        </Text>
        {this.renderFeeAmount()}
      </View>
    );
  }
}

FeesContainerView.propTypes = {
  sellerShippingCost: PropTypes.number.isRequired,
  listingFee: PropTypes.string.isRequired,
  feeAmount: PropTypes.string.isRequired,
};

export default FeesContainerView;
