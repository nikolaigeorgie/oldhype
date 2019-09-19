import React, { Component } from 'react';
import { Animated } from 'react-native';
import connect from 'react-redux/es/connect/connect';
import PropTypes from 'prop-types';
import CreditCardFormView from './Views';
import { fullNameValidator } from '../../../../lib/utils/Validators/Validators';

class CreditCardForm extends Component {
  constructor(props) {
    super(props);

    const { fullNameIsValid, fullNameError } = fullNameValidator(
      props.fullName,
    );

    this.state = {
      cardType: '',
      dateIsValid: false,
      expYear: null,
      expMonth: null,
      numberIsValid: false,
      number: '',
      cvcIsValid: false,
      isValid: false,
      cvc: '',
      fullName: props.fullName,
      fullNameError,
      fullNameIsValid,
    };

    this.inputAccessoryButtonHeight = new Animated.Value(0);
    this.onChangeNumber = this.onChangeNumber.bind(this);
    this.onChangeDate = this.onChangeDate.bind(this);
    this.onChangeCVC = this.onChangeCVC.bind(this);
    this.onChangeFullName = this.onChangeFullName.bind(this);
    // refs
    this.focusExpiration = this.focusExpiration.bind(this);
    this.registerExpiration = this.registerExpiration.bind(this);
    this.focusCVC = this.focusCVC.bind(this);
    this.registerCVC = this.registerCVC.bind(this);
  }

  onChangeNumber(numberIsValid, number, cardType) {
    if (numberIsValid) {
      this.focusExpiration();
    }

    this.setState({ numberIsValid, number, cardType }, () => {
      this.validateAllData();
    });
  }

  onChangeDate(dateIsValid, expMonth, expYear) {
    if (dateIsValid) {
      this.focusCVC();
    }

    this.setState({ dateIsValid, expMonth, expYear }, () => {
      this.validateAllData();
    });
  }

  onChangeCVC(cvcIsValid, cvc) {
    this.setState({ cvcIsValid, cvc }, () => {
      this.validateAllData();
    });
  }

  onChangeFullName(fullName) {
    const { fullNameIsValid, fullNameError } = fullNameValidator(fullName);
    this.setState({ fullName, fullNameIsValid, fullNameError }, () => {
      this.validateAllData();
    });
  }

  validateAllData() {
    const {
      numberIsValid,
      dateIsValid,
      cvcIsValid,
      fullNameIsValid,
    } = this.state;
    const isValid =
      numberIsValid && dateIsValid && cvcIsValid && fullNameIsValid;

    this.setState({ isValid });

    const { cvc, expYear, expMonth, number, fullName } = this.state;
    this.props.handleFieldParamsChange(isValid, {
      cvc,
      number,
      expYear: parseInt(expYear, 10) || '',
      expMonth: parseInt(expMonth, 10) || '',
      fullName,
    });
  }

  registerExpiration(ref) {
    this.expirationRef = ref;
  }

  registerCVC(ref) {
    this.CVCRef = ref;
  }

  focusExpiration() {
    this.expirationRef.focus();
  }

  focusCVC() {
    this.CVCRef.focus();
  }

  render() {
    return (
      <CreditCardFormView
        onChangeNumber={this.onChangeNumber}
        onChangeDate={this.onChangeDate}
        onChangeCVC={this.onChangeCVC}
        cardType={this.state.cardType}
        fullName={this.state.fullName}
        fullNameError={this.state.fullNameError}
        onChangeFullName={this.onChangeFullName}
        // focus functions
        registerExpiration={this.registerExpiration}
        registerCVC={this.registerCVC}
        inputAccessoryButtonHeight={this.inputAccessoryButtonHeight}
        isValid={this.state.isValid}
        inputAccessoryOnPress={this.props.inputAccessoryOnPress}
        isSellerPayout={this.props.isSellerPayout}
      />
    );
  }
}

CreditCardForm.propTypes = {
  handleFieldParamsChange: PropTypes.func.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  fullName: PropTypes.string.isRequired,
  isSellerPayout: PropTypes.bool,
};

CreditCardForm.defaultProps = {
  isSellerPayout: false,
};

const mapStateToProps = state => ({
  fullName: state.user.data.fullName,
});

export default connect(
  mapStateToProps,
  null,
)(CreditCardForm);
