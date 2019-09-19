import React, { Component } from 'react';
import { View, Text, TouchableOpacity, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import SettingsNavBar from '../../../../../components/Base/NavBars/SettingsNavBar/index';
import HTextField from '../../../../../components/Base/TextInputs/HTextField/index';
import DarkTextButton from '../../../../../components/Base/Buttons/DarkTextButton/index';
import Avatar from '../../../../../components/Avatar';

class SignUpUsernameScreenView extends Component {
  constructor(props) {
    super(props);
    this.renderInputAccessory = this.renderInputAccessory.bind(this);
    this.registerUsernameRef = this.registerUsernameRef.bind(this);
    this.registerPasswordRef = this.registerPasswordRef.bind(this);
    this.focusUsername = this.focusUsername.bind(this);
    this.focusPassword = this.focusPassword.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidAppear() {
    this.focusUsername();
  }

  registerUsernameRef(ref) {
    this.usernameRef = ref;
  }

  registerPasswordRef(ref) {
    this.passwordRef = ref;
  }

  focusUsername() {
    this.usernameRef.focus();
  }

  focusPassword() {
    this.passwordRef.focus();
  }

  renderInputAccessory() {
    const title = this.props.passwordIsVisible
      ? 'Hide Password'
      : 'Reveal Password';
    return (
      <TouchableOpacity
        onPress={this.props.togglePasswordVisibility}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        <Text style={styles.revealPasswordText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Credentials"
          componentId={this.props.componentId}
        />
        <View style={styles.innerContainer}>
          <View style={styles.avatarContainer}>
            <Avatar avatar={this.props.avatarSource} isDarkLoader />
          </View>
          <HTextField
            label="Username"
            passedRef={this.registerUsernameRef}
            onChangeText={this.props.onChangeUsername}
            errorText={this.props.usernameError}
            value={this.props.username}
            onSubmitEditing={this.focusPassword}
          />
          <HTextField
            passedRef={this.registerPasswordRef}
            onChangeText={this.props.onChangePassword}
            errorText={this.props.passwordError}
            value={this.props.password}
            label="Password"
            renderAccessory={this.renderInputAccessory}
            secureTextEntry={!this.props.passwordIsVisible}
            onSubmitEditing={Keyboard.dismiss}
            autoCorrect={false}
          />
          <View style={styles.buttonContainer}>
            <DarkTextButton
              onPress={this.props.signUserUp}
              buttonText="Sign Up"
              disabled={
                !this.props.usernameIsValid ||
                !this.props.passwordIsValid ||
                this.props.loading
              }
              loading={this.props.loading}
            />
          </View>
        </View>
      </View>
    );
  }
}

SignUpUsernameScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
  signUserUp: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  avatarSource: PropTypes.string.isRequired,
  // text field props
  username: PropTypes.string.isRequired,
  usernameError: PropTypes.string.isRequired,
  onChangeUsername: PropTypes.func.isRequired,
  password: PropTypes.string.isRequired,
  passwordError: PropTypes.string.isRequired,
  onChangePassword: PropTypes.func.isRequired,
  passwordIsVisible: PropTypes.bool.isRequired,
  togglePasswordVisibility: PropTypes.func.isRequired,
  // sign up button props
  passwordIsValid: PropTypes.bool.isRequired,
  usernameIsValid: PropTypes.bool.isRequired,
};

export default SignUpUsernameScreenView;
