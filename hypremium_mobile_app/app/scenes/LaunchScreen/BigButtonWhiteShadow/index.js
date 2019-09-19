import React, { Component } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class BigButtonWhiteShadow extends Component {
  render() {
    return (
      <TouchableOpacity
        style={styles.containerView}
        onPress={this.props.onPress}
        disabled={this.props.disabled}
      >
        <View style={styles.textContainer}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.9}
            style={styles.text}
          >
            {this.props.text}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
}

BigButtonWhiteShadow.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

BigButtonWhiteShadow.defaultProps = {
  disabled: false,
};

export default BigButtonWhiteShadow;
