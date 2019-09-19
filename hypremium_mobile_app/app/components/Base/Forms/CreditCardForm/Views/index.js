import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import CreditCardTextInput from '../../../TextInputs/CreditCardTextInput';
import DateTextInput from '../../../TextInputs/DateTextInput';
import CVCTextInput from '../../../TextInputs/CVCTextInput';
import InputAccessoryButton from '../../../Buttons/InputAccessoryButton';
import HTextField from '../../../TextInputs/HTextField';

class CreditCardFormView extends Component {
  constructor(props) {
    super(props);

    this.registerCreditCardRef = this.registerCreditCardRef.bind(this);
    this.focusCreditCard = this.focusCreditCard.bind(this);
  }

  componentDidMount() {
    if (!this.props.isSellerPayout) {
      setTimeout(() => this.focusCreditCard(), 500);
    }
  }

  focusCreditCard() {
    this.creditCardRef.focus();
  }

  registerCreditCardRef(ref) {
    this.creditCardRef = ref;
  }

  render() {
    return (
      <View>
        <CreditCardTextInput
          onChangeNumber={this.props.onChangeNumber}
          registerCreditCardRef={this.registerCreditCardRef}
        />
        <View style={styles.secondLineContainer}>
          <DateTextInput
            onChangeDate={this.props.onChangeDate}
            registerExpiration={this.props.registerExpiration}
          />
          <CVCTextInput
            onChangeCVC={this.props.onChangeCVC}
            cardType={this.props.cardType}
            registerCVC={this.props.registerCVC}
          />
        </View>
        {!this.props.isSellerPayout && (
          <View style={styles.fullNameContainer}>
            <HTextField
              onChangeText={this.props.onChangeFullName}
              value={this.props.fullName}
              errorText={this.props.fullNameError}
              label="Full Legal Name"
              inputAccessoryViewID="creditCardInputButtonID"
            />
          </View>
        )}
        <InputAccessoryButton
          onPress={this.props.inputAccessoryOnPress}
          nativeID="creditCardInputButtonID"
          isValid={this.props.isValid}
          disabled={!this.props.isValid}
          text="NEXT"
        />
      </View>
    );
  }
}

CreditCardFormView.propTypes = {
  onChangeFullName: PropTypes.func.isRequired,
  onChangeNumber: PropTypes.func.isRequired,
  onChangeDate: PropTypes.func.isRequired,
  onChangeCVC: PropTypes.func.isRequired,
  fullName: PropTypes.string.isRequired,
  fullNameError: PropTypes.string.isRequired,
  cardType: PropTypes.string.isRequired,
  inputAccessoryButtonHeight: PropTypes.shape({
    _value: PropTypes.number,
  }).isRequired,
  isValid: PropTypes.bool.isRequired,
  // refs
  registerExpiration: PropTypes.func.isRequired,
  registerCVC: PropTypes.func.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  isSellerPayout: PropTypes.bool.isRequired,
};

export default CreditCardFormView;
