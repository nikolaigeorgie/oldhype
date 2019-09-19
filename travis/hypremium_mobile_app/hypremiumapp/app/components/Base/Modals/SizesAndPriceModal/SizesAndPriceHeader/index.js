import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../../themes/Images';
import styles from './styles';

class SizesAndPriceHeader extends Component {
  render() {
    return (
      <View style={styles.header}>
        <View style={{ flex: 1 }} />
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
        </View>
        <TouchableOpacity
          onPress={this.props.onPress}
          style={styles.closeButtonContainer}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <Image
            source={Images.xIcon}
            style={styles.closeButton}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    );
  }
}

SizesAndPriceHeader.propTypes = {
  onPress: PropTypes.func.isRequired,
  headerText: PropTypes.string.isRequired,
};

export default SizesAndPriceHeader;
