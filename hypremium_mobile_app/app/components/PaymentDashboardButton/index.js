import PropTypes from 'prop-types';
import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { ApplicationStyles, Images } from '../../themes';
import styles from './styles';
import GlowingDot from '../Lottie/GlowingDot';

class PaymentDashboardButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        disabled={this.props.disabled}
        style={[
          styles.paymentDashboardContainer,
          { zIndex: this.props.zIndex },
          this.props.shadow && ApplicationStyles.mediumShadowBlack,
        ]}
        onPress={this.props.onPress}
      >
        <View style={styles.textHolder}>
          <Image
            resizeMode="contain"
            style={styles.cashIcon}
            source={Images.paymentDashboardIcon}
          />
          <Text style={styles.cashOutNowText}>{this.props.title}</Text>
        </View>
        <View>
          <GlowingDot isGreen={this.props.isGreen} />
        </View>
      </TouchableOpacity>
    );
  }
}

PaymentDashboardButton.propTypes = {
  disabled: PropTypes.bool,
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  isGreen: PropTypes.bool.isRequired,
  shadow: PropTypes.bool,
  zIndex: PropTypes.number,
};

PaymentDashboardButton.defaultProps = {
  disabled: false,
  shadow: true,
  zIndex: 0,
};

export default PaymentDashboardButton;
