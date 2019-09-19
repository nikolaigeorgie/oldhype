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
};

DigitTextField.defaultProps = {
  digit: '',
  marginBottom: 0,
  placeholder: '',
};

export default DigitTextField;
