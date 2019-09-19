import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TextField } from 'react-native-material-textfield';
import valid from 'card-validator';
import { View } from 'react-native';
import styles from './styles';
import Colors from '../../../../themes/Colors';
import { getMonthAndYearFrom } from '../../../../lib/utils/DateFormatter';

class DateTextInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      value: '',
      errorMessage: '',
    };

    this.onChangeText = this.onChangeText.bind(this);
    this.validateDate = this.validateDate.bind(this);
  }

  onChangeText(typedValue) {
    const { value } = this.state;
    let formattedValue = '';

    if (typedValue.length === 2 && typedValue.length > value.length) {
      formattedValue = `${typedValue}/`;
    } else if (typedValue.length === 3 && value.length === 2) {
      formattedValue = `${value}/${typedValue.slice(-1)}`;
    } else if (typedValue.length === 3 && typedValue.length < value.length) {
      formattedValue = typedValue.slice(0, -1);
    } else {
      formattedValue = typedValue;
    }

    this.setState({ value: formattedValue });
    this.validateDate(formattedValue);
  }

  validateDate(date) {
    const validChecker = valid.expirationDate(date);
    const { isValid } = validChecker;

    let errorMessage = '';
    if (!isValid && date.length === 5) {
      errorMessage = 'Invalid Expiration';
    }

    const [month, year] = getMonthAndYearFrom(date);

    this.setState({ errorMessage });
    this.props.onChangeDate(isValid, month, year);
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <TextField
          // actions
          value={this.state.value}
          onChangeText={this.onChangeText}
          // behavior
          ref={this.props.registerExpiration}
          inputAccessoryViewID="creditCardInputButtonID"
          label="MM/YY"
          tintColor={Colors.HDarkGray}
          autoCorrect={false}
          returnKeyType="next"
          enablesReturnKeyAutomatically
          keyboardType="numeric"
          error={this.state.errorMessage}
          // styles
          style={styles.inputText}
          labelTextStyle={styles.inputLabel}
          inputContainerStyle={styles.inputContainerStyle}
          errorColor={Colors.red}
          maxLength={5}
        />
      </View>
    );
  }
}

DateTextInput.propTypes = {
  onChangeDate: PropTypes.func.isRequired,
};

export default DateTextInput;
