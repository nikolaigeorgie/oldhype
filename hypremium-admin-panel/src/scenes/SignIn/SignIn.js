import React from 'react';

import { Auth, Logger, JS } from 'aws-amplify';
import { SignIn as AmplifySignIn } from 'aws-amplify-react';

import InputTextFieldLight from '../../components/Base/InputTextFieldLight/InputTextFieldLight';
import LightButton from '../../components/Base/LightButton/LightButton';
import loginVideo from '../../assets/login-video.mp4';

import SignInHeader from './SignInHeader/SignInHeader.js';

import './SignIn.css';

const logger = new Logger('SignIn');

export default class SignIn extends AmplifySignIn {
  constructor(props) {
    super(props);

    this.checkContact = this.checkContact.bind(this);
    this.signIn = this.signIn.bind(this);

    this._validAuthStates = ['signIn', 'signedOut', 'signedUp'];
    this.state = {
      loading: false,
      error: false,
      displayError: false,
      username: '',
      password: ''
    };
    this.updateInput = this.updateInput.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      if (this.vid) {
        this.vid.play();
      }
    }, 300);
  }

  updateInput({ target: { name, value } }) {
    this.setState({ [name]: value });
  }

  handleSubmit = () => {
    this.signIn();
  };

  handleKeySubmit = event => {
    if (event.key === 'Enter') {
      this.handleSubmit();
    }
  };

  toggleLoading = () => {
    this.setState({ loading: !this.state.loading });
  };

  checkContact(user) {
    Auth.verifiedContact(user).then(data => {
      if (!JS.isEmpty(data.verified)) {
        setTimeout(() => {
          this.changeState('signedIn', user);
        }, 1000);
      } else {
        user = Object.assign(user, data);
        this.changeState('verifyContact', user);
      }
    });
  }

  signIn() {
    const { username, password } = this.state;
    this.toggleLoading();
    Auth.signIn(username, password)
      .then(user => {
        logger.debug(user);
        if (
          user.challengeName === 'SMS_MFA' ||
          user.challengeName === 'SOFTWARE_TOKEN_MFA'
        ) {
          logger.debug('confirm user with ' + user.challengeName);
          this.changeState('confirmSignIn', user);
        } else if (user.challengeName === 'NEW_PASSWORD_REQUIRED') {
          logger.debug('require new password', user.challengeParam);
          this.changeState('requireNewPassword', user);
        } else if (user.challengeName === 'MFA_SETUP') {
          logger.debug('TOTP setup', user.challengeParam);
          this.changeState('TOTPSetup', user);
        } else {
          this.checkContact(user);
        }
      })
      .catch(err => {
        this.error(err);
        this.toggleLoading();
        this.setState({ displayError: true });
      });
  }

  render() {
    return (
      <div className="SignIn">
        <video
          ref={vid => (this.vid = vid)}
          id="backgroundVideo"
          muted="muted"
          autoPlay=""
          loop
          preload="true"
        >
          <source src={loginVideo} type="video/mp4" />
        </video>
        <div className="mainContainer">
          <SignInHeader />
          <div className="sni-form">
            <InputTextFieldLight
              key="username"
              name="username"
              placeholder="Username"
              handleChange={this.updateInput}
              onKeyPress={this.handleKeySubmit}
            />
            <InputTextFieldLight
              key="password"
              name="password"
              placeholder="Password"
              type="password"
              handleChange={this.updateInput}
              onKeyPress={this.handleKeySubmit}
              autoComplete="new-password"
              responsibleForError
              displayError={this.state.displayError}
            />
            <LightButton
              id="sni-submit"
              value="Log In"
              onClick={this.handleSubmit}
              loading={this.state.loading}
            />
          </div>
        </div>
      </div>
    );
  }
}
