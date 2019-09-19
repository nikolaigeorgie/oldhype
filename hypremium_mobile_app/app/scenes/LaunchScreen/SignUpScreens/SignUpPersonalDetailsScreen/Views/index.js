import React, { Component } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import DarkTextButton from '../../../../../components/Base/Buttons/DarkTextButton/index';
import SettingsNavBar from '../../../../../components/Base/NavBars/SettingsNavBar/index';
import HTextField from '../../../../../components/Base/TextInputs/HTextField/index';
import styles from './styles';
import Avatar from '../../../../../components/Avatar/index';

class SignUpPersonalDetailsScreenView extends Component {
  constructor(props) {
    super(props);

    this.registerFullNameRef = this.registerFullNameRef.bind(this);
    this.registerEmailRef = this.registerEmailRef.bind(this);
    this.focusEmail = this.focusEmail.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidAppear() {
    this.emailRef.focus();
  }

  registerFullNameRef(ref) {
    this.fullNameRef = ref;
  }

  registerEmailRef(ref) {
    this.emailRef = ref;
  }

  focusEmail() {
    this.fullNameRef.focus();
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Create Account"
          componentId={this.props.componentId}
        />
        <View style={styles.innerContainer}>
          <View style={styles.avatarContainer}>
            <Avatar
              isUserSignUp={this.props.avatarSourceCallback}
              avatar={this.props.avatarSource}
              isDarkLoader
            />
            <Text style={styles.imageTextBlurb}>
              {this.props.avatarSource ? '' : 'Add a Profile Picture'}
            </Text>
          </View>
          <HTextField
            passedRef={this.registerEmailRef}
            label="Email"
            value={this.props.email}
            onChangeText={this.props.onChangeEmail}
            errorText={this.props.emailError}
            onSubmitEditing={this.focusEmail}
          />
          <HTextField
            passedRef={this.registerFullNameRef}
            label="Full Name"
            onChangeText={this.props.onChangeFullName}
            value={this.props.fullName}
            errorText={this.props.fullNameError}
            autoCapitalize="words"
            onSubmitEditing={this.props.segueToCredentialsScreen}
          />
          <View style={styles.buttonContainer}>
            <DarkTextButton
              onPress={this.props.segueToCredentialsScreen}
              buttonText="Continue"
              disabled={
                !(this.props.emailIsValid && this.props.fullNameIsValid)
              }
            />
          </View>
        </View>
      </View>
    );
  }
}

SignUpPersonalDetailsScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
  segueToCredentialsScreen: PropTypes.func.isRequired,
  // TextField props
  fullName: PropTypes.string.isRequired,
  fullNameError: PropTypes.string.isRequired,
  fullNameIsValid: PropTypes.bool.isRequired,
  onChangeFullName: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
  emailError: PropTypes.string.isRequired,
  emailIsValid: PropTypes.bool.isRequired,
  onChangeEmail: PropTypes.func.isRequired,
  // Avatar Props
  avatarSourceCallback: PropTypes.func.isRequired,
  avatarSource: PropTypes.string.isRequired,
};

export default SignUpPersonalDetailsScreenView;
