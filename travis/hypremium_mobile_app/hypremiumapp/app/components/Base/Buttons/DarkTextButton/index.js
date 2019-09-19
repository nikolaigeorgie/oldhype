import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class DarkTextButton extends Component {
  render() {
    return (
      <TouchableOpacity
        style={styles.containerView}
        onPress={this.props.onPress}
      >
        <Text style={styles.text}>{this.props.buttonText} </Text>
      </TouchableOpacity>
    );
  }
}

DarkTextButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default DarkTextButton;
