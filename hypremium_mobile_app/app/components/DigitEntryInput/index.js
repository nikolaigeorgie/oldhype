import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import DigitTextField from '../Base/TextInputs/DigitTextField';

class DigitEntryInput extends Component {
  render() {
    const { data: rawData, placeHolderText } = this.props;
    const data = rawData.split('');
    return (
      <View style={styles.inputContainer}>
        {data.map((digit, index) => (
          <DigitTextField
            digit={digit !== ' ' ? digit : null}
            placeholder={placeHolderText}
            key={`DigitEntryInput${index}`}
            leftDigit={index === 0 || true}
            rightDigit={index === data.length - 1 || true}
          />
        ))}
        {this.props.children}
      </View>
    );
  }
}

DigitEntryInput.propTypes = {
  data: PropTypes.string,
  placeHolderText: PropTypes.string,
  children: PropTypes.node.isRequired,
};

DigitEntryInput.defaultProps = {
  data: '    ',
  placeHolderText: '',
  children: null,
};

export default DigitEntryInput;
