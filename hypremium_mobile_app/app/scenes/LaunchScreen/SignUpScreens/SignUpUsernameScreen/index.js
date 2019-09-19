import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { Answers } from 'react-native-fabric';
import connect from 'react-redux/es/connect/connect';
import SignUpUsernameScreenView from './Views/index';
import {
  usernameValidator,
  validatePassword,
} from '../../../../lib/utils/Validators/Validators';
import {
  finishAuthFlow,
  getCurrentUserAttributes,
  refreshAuthStatus,
} from '../../../../lib/AmplifyUtils/index';
import { configureCrashlytics } from '../../../../lib/utils/UserUtils';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import AppConfig from '../../../../config/AppConfig';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { errorMessage } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { updateUserSignUpAttributes } from '../../../../redux/User/Data/actions';

class SignUpUsernameScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      username: '',
      usernameIsValid: false,
      usernameError: '',
      password: '',
      passwordIsValid: false,
      passwordIsVisible: false,
      passwordError: '',
      loading: false,
    };

    this.onChangeUsername = this.onChangeUsername.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.togglePasswordVisibility = this.togglePasswordVisibility.bind(this);
    this.signUserUp = this.signUserUp.bind(this);
  }

  onChangeUsername(username) {
    const { usernameIsValid, usernameError } = usernameValidator(
      username.trim(),
    );
    this.setState({ username, usernameIsValid, usernameError });
  }

  onChangePassword(password) {
    const { passwordError, passwordIsValid } = validatePassword(password);
    this.setState({ password, passwordError, passwordIsValid });
  }

  togglePasswordVisibility() {
    this.setState({ passwordIsVisible: !this.state.passwordIsVisible });
  }

  signUserUp() {
    if (this.state.loading) return;
    this.setState({ loading: true }, async () => {
      try {
        const {
          dispatch,
          accountSignUpConfig: { email, fullName },
        } = this.props;
        const { username, password } = this.state;
        const { username: id } = await getCurrentUserAttributes();
        const scrubbedUsername = username.trim().toLowerCase();

        await Promise.all([
          finishAuthFlow(password, {
            email,
            preferred_username: scrubbedUsername,
            name: fullName,
          }),
          dispatch(
            updateUserSignUpAttributes(
              id,
              username.toLowerCase(),
              fullName,
              email,
            ),
          ),
          configureCrashlytics(username, email, id),
          Answers.logSignUp('Manual', true),
          dispatch(refreshAuthStatus()),
        ]);
        Navigation.setStackRoot(this.props.componentId, {
          component: {
            name: Routes.OnBoardingBrands,
            options: {
              animations: {
                setStackRoot: {
                  enable: true,
                },
              },
            },
          },
        });
      } catch (err) {
        this.setState({ loading: false });
        const message =
          errorMessage(err.message, 'cognito') || 'An error occurred.';
        AppConfig.bugsnag.notify(new Error(message));
        Answers.logSignUp('Manual', false);
        oneButtonAlert('Sorry', message, { text: 'continue' });
      }
    });
  }

  render() {
    return (
      <SignUpUsernameScreenView
        componentId={this.props.componentId}
        signUserUp={this.signUserUp}
        avatarSource={this.props.accountSignUpConfig.avatarSource}
        // Text field props
        username={this.state.username}
        usernameError={this.state.usernameError}
        onChangeUsername={this.onChangeUsername}
        password={this.state.password}
        passwordError={this.state.passwordError}
        passwordIsValid={this.state.passwordIsValid}
        onChangePassword={this.onChangePassword}
        passwordIsVisible={this.state.passwordIsVisible}
        togglePasswordVisibility={this.togglePasswordVisibility}
        // Button props
        usernameIsValid={this.state.usernameIsValid}
        loading={this.state.loading}
      />
    );
  }
}

SignUpUsernameScreen.propTypes = {
  accountSignUpConfig: PropTypes.shape({
    email: PropTypes.string.isRequired,
    fullName: PropTypes.string.isRequired,
    avatarSource: PropTypes.string.isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SignUpUsernameScreen);
