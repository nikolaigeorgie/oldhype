import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import SignUpPersonalDetailsScreenView from './Views/index';
import {
  fullNameValidator,
  validateEmail,
} from '../../../../lib/utils/Validators/Validators';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { updateStateLocally } from '../../../../redux/User/Data/actions';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';

class SignUpPersonalDetailsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fullName: '',
      email: '',
      fullNameError: '',
      emailError: '',
      fullNameIsValid: false,
      emailIsValid: false,
      avatarSource: '',
    };

    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangeFullName = this.onChangeFullName.bind(this);
    this.avatarSourceCallback = this.avatarSourceCallback.bind(this);
    this.segueToCredentialsScreen = this.segueToCredentialsScreen.bind(this);
  }

  onChangeEmail(email) {
    const { emailIsValid, emailError } = validateEmail(email);
    this.setState({ email, emailIsValid, emailError });
  }

  onChangeFullName(fullName) {
    const { fullNameIsValid, fullNameError } = fullNameValidator(
      fullName.trim(),
    );
    this.setState({ fullName, fullNameIsValid, fullNameError });
  }

  avatarSourceCallback(source) {
    this.setState({ avatarSource: source });
  }

  segueToCredentialsScreen() {
    const {
      fullName,
      email,
      avatarSource,
      fullNameError,
      emailError,
    } = this.state;
    if (fullNameError || emailError) {
      const message = fullNameError ? 'full name' : 'email';
      oneButtonAlert(
        'Sorry',
        `There was an issue with the ${message} you provided.`,
        { text: 'continue' },
      );
    } else {
      this.props.dispatch(updateStateLocally({ email }));
      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SignUpUsernameScreen,
          passProps: {
            accountSignUpConfig: { fullName, email, avatarSource },
          },
        },
      });
    }
  }

  render() {
    return (
      <SignUpPersonalDetailsScreenView
        componentId={this.props.componentId}
        fullName={this.state.fullName}
        fullNameError={this.state.fullNameError}
        fullNameIsValid={this.state.fullNameIsValid}
        email={this.state.email}
        emailError={this.state.emailError}
        emailIsValid={this.state.emailIsValid}
        onChangeEmail={this.onChangeEmail}
        onChangeFullName={this.onChangeFullName}
        avatarSourceCallback={this.avatarSourceCallback}
        avatarSource={this.state.avatarSource}
        segueToCredentialsScreen={this.segueToCredentialsScreen}
      />
    );
  }
}

SignUpPersonalDetailsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
};

export default connect(
  null,
  null,
)(SignUpPersonalDetailsScreen);
