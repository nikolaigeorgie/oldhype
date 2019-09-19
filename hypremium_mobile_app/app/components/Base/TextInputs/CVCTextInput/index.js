import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TextField } from 'react-native-material-textfield';
import valid from 'card-validator';
import { View } from 'react-native';
import styles from './styles';
import Colors from '../../../../themes/Colors';

class CVCTextInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      value: '',
      errorMessage: '',
    };

    this.onChangeText = this.onChangeText.bind(this);
    this.validateDate = this.validateDate.bind(this);
  }

  onChangeText(value) {
    this.setState({ value });
    this.validateDate(value);
  }

  validateDate(value) {
    const valueLength = this.props.cardType === 'american-express' ? 4 : 3;
    const validChecker = valid.cvv(value, valueLength);
    const { isValid } = validChecker;
    let errorMessage = '';

    if (!isValid && value.length >= 3) {
      errorMessage = 'Invalid CVC';
    }

    this.setState({ errorMessage });
    this.props.onChangeCVC(isValid, value);
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <TextField
          ref={this.props.registerCVC}
          // actions
          value={this.state.value}
          onChangeText={this.onChangeText}
          // behavior
          label="CVC"
          tintColor={Colors.HDarkGray}
          autoCorrect={false}
          returnKeyType="go"
          enablesReturnKeyAutomatically
          keyboardType="numeric"
          error={this.state.errorMessage}
          inputAccessoryViewID="creditCardInputButtonID"
          // styles
          style={styles.inputText}
          labelTextStyle={styles.inputLabel}
          inputContainerStyle={styles.inputContainerStyle}
          errorColor={Colors.red}
          maxLength={this.props.cardType === 'american-express' ? 4 : 3}
        />
      </View>
    );
  }
}

CVCTextInput.propTypes = {
  onChangeCVC: PropTypes.func.isRequired,
  cardType: PropTypes.string.isRequired,
  registerCVC: PropTypes.func.isRequired,
};

export default CVCTextInput;
