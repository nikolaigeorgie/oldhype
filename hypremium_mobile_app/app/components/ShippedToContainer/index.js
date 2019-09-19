import React, { Component } from 'react';
import { Image, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../themes';
import styles from './styles';

class ShippedToContainer extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.addressLabel}>Shipping to</Text>
          <Text style={styles.addressText}>{this.props.name}</Text>
          <Text style={styles.addressText}>{this.props.addressOne}</Text>
          <Text style={styles.addressText}>{this.props.addressTwo}</Text>
        </View>
        <View style={styles.shippingLabelImage}>
          <Image
            source={Images.ups}
            style={styles.shippingImage}
            resizeMode="contain"
          />
        </View>
      </View>
    );
  }
}

ShippedToContainer.propTypes = {
  name: PropTypes.string.isRequired,
  addressOne: PropTypes.string.isRequired,
  addressTwo: PropTypes.string.isRequired,
};

export default ShippedToContainer;
