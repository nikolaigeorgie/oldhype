import React, { Component } from 'react';
import {
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  View,
  Keyboard,
} from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import SignInButtons from '../../../../components/SignInButtons';
import BorderedButton from '../../../../components/Base/Buttons/BorderedButton';
import FullScreenSpinningLoader from '../../../../components/Lottie/Loaders/FullScreenSpinningLoader';
import HTextField from '../../../../components/Base/TextInputs/HTextField';

class LoginScreenView extends Component {
  constructor(props) {
    super(props);

    this.registerPasswordRef = this.registerPasswordRef.bind(this);
    this.registerUsernameRef = this.registerUsernameRef.bind(this);
    this.focusUsername = this.focusUsername.bind(this);
    this.focusPassword = this.focusPassword.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidAppear() {
    this.usernameRef.focus();
  }

  registerPasswordRef(ref) {
    this.passwordRef = ref;
  }

  registerUsernameRef(ref) {
    this.usernameRef = ref;
  }

  focusUsername() {
    this.usernameRef.focus();
  }

  focusPassword() {
    this.passwordRef.focus();
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.mainContainer}>
          <SettingsNavBar
            headerText="Welcome back"
            componentId={this.props.componentId}
            hasRightLogoImage
          />
          <View style={styles.innerContainer}>
            <HTextField
              passedRef={this.registerUsernameRef}
              onChangeText={this.props.onChangeTextUsername}
              value={this.props.usernameValue}
              label="Username"
              onSubmitEditing={this.focusPassword}
            />
            <HTextField
              passedRef={this.registerPasswordRef}
              onChangeText={this.props.onChangeTextPassword}
              value={this.props.passwordValue}
              label="Password"
              secureTextEntry
            />
            <TouchableOpacity
              onPress={this.props.segueToForgotPasswordScreen}
              style={styles.forgotCredentialsButton}
            >
              <Text style={styles.forgotText}>Forgot credentials?</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.signInButtonsContainer}>
            <SignInButtons
              inView={this.props.signInButtonsInView}
              authenticationType={this.props.authenticationType}
              login={this.props.handleTouchIdButtonPress}
              toggleFullScreenLoader={this.props.toggleFullScreenLoader}
              parentComponentName={this.props.parentComponentName}
              parentComponentId={this.props.parentComponentId}
            />
            <BorderedButton
              title="Login"
              onPress={this.props.loginPressed}
              buttonStyle={styles.loginButton}
              textStyle={styles.loginButtonText}
              isLoading={this.props.isLoading}
              disabled={this.props.loginButtonDisabled}
            />
          </View>
          <FullScreenSpinningLoader
            isVisible={this.props.fullLoaderIsVisible}
            showLoader={this.props.touchIdSuccess}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

LoginScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
  segueToForgotPasswordScreen: PropTypes.func.isRequired,
  toggleFullScreenLoader: PropTypes.func.isRequired,
  // Sign In Buttons
  signInButtonsInView: PropTypes.bool.isRequired,
  authenticationType: PropTypes.string,
  handleTouchIdButtonPress: PropTypes.func.isRequired,
  parentComponentName: PropTypes.string.isRequired,
  parentComponentId: PropTypes.string.isRequired,
  fullLoaderIsVisible: PropTypes.bool.isRequired,
  touchIdSuccess: PropTypes.bool.isRequired,
  // text fields
  onChangeTextUsername: PropTypes.func.isRequired,
  usernameValue: PropTypes.string.isRequired,
  passwordValue: PropTypes.string.isRequired,
  onChangeTextPassword: PropTypes.func.isRequired,
  // login button
  loginPressed: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  loginButtonDisabled: PropTypes.bool.isRequired,
};

LoginScreenView.defaultProps = {
  authenticationType: null,
};

export default LoginScreenView;
