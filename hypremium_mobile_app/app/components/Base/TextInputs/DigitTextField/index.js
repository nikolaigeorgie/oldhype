import React, { Component } from 'react';
import { TextInput } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class DigitTextField extends Component {
  render() {
    return (
      <TextInput
        style={[
          styles.containerView,
          { marginBottom: this.props.marginBottom },
          this.props.leftDigit && styles.leftDigit,
          this.props.rightDigit && styles.rightDigit,
        ]}
        value={this.props.digit}
        placeholder={this.props.placeholder}
        textAlign="center"
        editable={false}
      />
    );
  }
}

DigitTextField.propTypes = {
  digit: PropTypes.string,
  placeholder: PropTypes.string,
  marginBottom: PropTypes.number,
  leftDigit: PropTypes.bool,
  rightDigit: PropTypes.bool,
};

DigitTextField.defaultProps = {
  digit: '',
  marginBottom: 0,
  placeholder: '',
  leftDigit: false,
  rightDigit: false,
};

export default DigitTextField;
