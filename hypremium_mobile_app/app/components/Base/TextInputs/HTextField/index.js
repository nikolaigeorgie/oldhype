import React, { Component } from 'react';
import { TextField } from 'react-native-material-textfield';
import PropTypes from 'prop-types';
import { Colors } from '../../../../themes';
import styles from './styles';

class HTextField extends Component {
  render() {
    return (
      <TextField
        ref={this.props.passedRef}
        label={this.props.label}
        tintColor={this.props.tintColor}
        autoCorrect={false}
        autoCapitalize={this.props.autoCapitalize}
        returnKeyType={this.props.returnKeyType}
        style={styles.inputText}
        labelTextStyle={styles.inputLabel}
        value={this.props.value}
        onChangeText={this.props.onChangeText}
        error={this.props.errorText}
        renderAccessory={this.props.renderAccessory}
        secureTextEntry={this.props.secureTextEntry}
        errorColor={Colors.red}
        onSubmitEditing={this.props.onSubmitEditing}
        enablesReturnKeyAutomatically
        textContentType={this.props.textContentType}
        editable={this.props.editable}
        maxLength={this.props.maxLength}
        keyboardType={this.props.keyboardType}
        inputAccessoryViewID={this.props.inputAccessoryViewID}
      />
    );
  }
}

HTextField.propTypes = {
  onChangeText: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  returnKeyType: PropTypes.string,
  autoCapitalize: PropTypes.string,
  label: PropTypes.string.isRequired,
  tintColor: PropTypes.string,
  errorText: PropTypes.string,
  renderAccessory: PropTypes.func,
  secureTextEntry: PropTypes.bool,
  passedRef: PropTypes.func,
  onSubmitEditing: PropTypes.func,
  textContentType: PropTypes.string,
  editable: PropTypes.bool,
  maxLength: PropTypes.number,
  keyboardType: PropTypes.string,
  inputAccessoryViewID: PropTypes.string,
};

HTextField.defaultProps = {
  returnKeyType: 'next',
  autoCapitalize: 'none',
  tintColor: Colors.HDarkGray,
  errorText: '',
  renderAccessory: null,
  secureTextEntry: false,
  onSubmitEditing: null,
  textContentType: 'none',
  editable: true,
  maxLength: 999,
  keyboardType: 'default',
  inputAccessoryViewID: 'NOT_VALID_ID_123',
};

export default HTextField;
