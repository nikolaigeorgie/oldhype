import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import NewPasswordEntryScreenView from './Views';
import { resetPasswordWithCode } from '../../../../lib/AmplifyUtils';
import {
  validateConfirmPassword,
  validatePassword,
} from '../../../../lib/utils/Validators/Validators';

class NewPasswordEntryScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      password: '',
      confirmPassword: '',
      passwordError: '',
      confirmPasswordError: '',
      passwordIsValid: false,
      confirmPasswordIsValid: false,
    };

    this.onPressNext = this.onPressNext.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.onChangeConfirmPassword = this.onChangeConfirmPassword.bind(this);
  }

  async onPressNext() {
    const { username, verificationCode } = this.props;
    const { password } = this.state;

    try {
      await resetPasswordWithCode(username, verificationCode, password);
    } catch (e) {
      this.setState({
        confirmPasswordError:
          'An error occurred. Please make sure you entered a valid password, and your confirmation code is correct.',
      });
    }
  }

  onChangePassword(password) {
    const { passwordError, passwordIsValid } = validatePassword(password);
    this.setState({ password, passwordError, passwordIsValid }, () => {
      if (this.state.confirmPassword !== '' || password === '') {
        this.onChangeConfirmPassword(this.state.confirmPassword);
      }
    });
  }

  onChangeConfirmPassword(confirmPassword) {
    const {
      confirmPasswordError,
      confirmPasswordIsValid,
    } = validateConfirmPassword(this.state.password, confirmPassword);
    this.setState({
      confirmPassword,
      confirmPasswordError,
      confirmPasswordIsValid,
    });
  }

  render() {
    return (
      <NewPasswordEntryScreenView
        onSubmit={this.onPressNext}
        passwordValue={this.state.password}
        confirmPasswordValue={this.state.confirmPassword}
        onChangePassword={this.onChangePassword}
        onChangeConfirmPassword={this.onChangeConfirmPassword}
        warningTextPassword={this.state.passwordError}
        warningTextConfirmPassword={this.state.confirmPasswordError}
        onPressBack={NavigationActions.pop}
        passwordIsValid={this.state.passwordIsValid}
        confirmPasswordIsValid={this.state.confirmPasswordIsValid}
      />
    );
  }
}

NewPasswordEntryScreen.propTypes = {
  username: PropTypes.string.isRequired,
  verificationCode: PropTypes.string.isRequired,
};

export default NewPasswordEntryScreen;
