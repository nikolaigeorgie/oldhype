import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ProductDetailsBigButton extends Component {
  render() {
    return (
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={this.props.onPress}
        disabled={this.props.disabled}
      >
        <Text style={this.props.disabled ? styles.textDisabled : styles.text}>
          {this.props.title}
        </Text>
      </TouchableOpacity>
    );
  }
}

ProductDetailsBigButton.propTypes = {
  title: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  onPress: PropTypes.func,
};

ProductDetailsBigButton.defaultProps = {
  onPress: () => {},
  disabled: false,
};

export default ProductDetailsBigButton;
