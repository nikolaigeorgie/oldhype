import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

class CheckoutInfoItem extends Component {
  render() {
    return (
      <View>
        <Text style={styles.headerStyle}>{this.props.headerTitle}</Text>
        <TouchableOpacity
          onPress={this.props.onPress}
          style={styles.optionButton}
        >
          <Text style={styles.statusText}>{this.props.statusHeader}</Text>
          <View style={styles.statusContainer}>{this.props.status}</View>
        </TouchableOpacity>
      </View>
    );
  }
}

CheckoutInfoItem.propTypes = {
  onPress: PropTypes.func.isRequired,
  statusHeader: PropTypes.string.isRequired,
  status: PropTypes.node.isRequired,
  headerTitle: PropTypes.string.isRequired,
};

export default CheckoutInfoItem;
