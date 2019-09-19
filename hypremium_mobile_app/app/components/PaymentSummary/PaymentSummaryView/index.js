import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import CouponButton from '../../Base/Buttons/CouponButton';
import styles from './styles';
import { Scaled } from '../../../themes';
import { buyerShippingFee } from '../../../lib/utils/ListingUtils';

const BOTTOM_MIN = ifIphoneX('19%') || Scaled.screen.width * 0.4;

class PaymentSummaryView extends PureComponent {
  render() {
    const { inFocus } = this.props;
    return (
      <View
        style={[
          styles.container,
          {
            bottom: inFocus ? BOTTOM_MIN : 0,
          },
        ]}
      >
        <View style={styles.informationContainer}>
          <Text style={styles.label}>Shipping</Text>
          <Text style={styles.label}>+ ${buyerShippingFee()}</Text>
        </View>
        <View style={styles.informationContainer}>
          <Text style={styles.label}>Authentication Fee</Text>
          <Text style={styles.athenticationFee}>FREE</Text>
        </View>
        <View style={styles.couponButtonContainer}>
          <CouponButton onPress={this.props.presentCouponModal} />
        </View>
      </View>
    );
  }
}

PaymentSummaryView.propTypes = {
  inFocus: PropTypes.bool.isRequired,
  presentCouponModal: PropTypes.func.isRequired,
};

export default PaymentSummaryView;
