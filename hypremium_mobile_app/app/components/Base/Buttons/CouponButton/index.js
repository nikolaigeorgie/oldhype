import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class CouponButton extends Component {
  render() {
    return (
      <TouchableOpacity
        style={styles.couponButton}
        onPress={this.props.onPress}
      >
        <Text style={styles.couponText}>Enter Coupon Code +</Text>
      </TouchableOpacity>
    );
  }
}

CouponButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default CouponButton;
