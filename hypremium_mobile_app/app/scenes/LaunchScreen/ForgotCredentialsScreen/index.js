import React, { PureComponent } from 'react';
import { Text, View, Keyboard, TouchableWithoutFeedback } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import NewLaunchScreenNavBar from '../../../components/Base/NavBars/LaunchScreenNavBar';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { resetPasswordCodeTrigger } from '../../../lib/AmplifyUtils';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import HTextField from '../../../components/Base/TextInputs/HTextField';

const KEYBOARD_HIDING_ANIMATION = 300;

class ForgotCredentialsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      blurb: 'A verification code will be sent to your phone number.',
      isLoading: false,
    };

    this.resetPassword = this.resetPassword.bind(this);
    this.segueBack = this.segueBack.bind(this);
    this.updateUsernameText = this.updateUsernameText.bind(this);
    this.registerTextInputRef = this.registerTextInputRef.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    trackScreenView('forgotCredentialsScreen');
  }

  componentDidAppear() {
    this.textInput.focus();
  }

  segueBack() {
    Keyboard.dismiss();
    setTimeout(
      () => Navigation.pop(this.props.componentId),
      KEYBOARD_HIDING_ANIMATION,
    );
  }

  registerTextInputRef(ref) {
    this.textInput = ref;
  }

  updateUsernameText(username) {
    this.setState({ username });
  }

  async resetPassword() {
    this.setState({ isLoading: true });
    try {
      await resetPasswordCodeTrigger(this.state.username);
      this.setState({ isLoading: false });
      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.CodeVerificationScreen,
          passProps: {
            isUserSignUp: false,
            username: this.state.username,
          },
        },
      });
    } catch (e) {
      this.setState({
        isLoading: false,
        blurb:
          'An error occurred, please try again or email us at support@hypremium.com',
      });
    }
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.containerView}>
          <NewLaunchScreenNavBar
            text="FORGOT PASSWORD"
            onPress={this.segueBack}
          />
          <View style={styles.mainContent}>
            <View style={styles.headerContainer}>
              <Text style={styles.headerText}>Hypremium.</Text>
            </View>
            <View style={styles.textAndBlurbContainer}>
              <HTextField
                passedRef={this.registerTextInputRef}
                onChangeText={this.updateUsernameText}
                value={this.state.username}
                label="Username"
                autoCapitalize="none"
              />
              <Text style={styles.descriptionText}>{this.state.blurb}</Text>
            </View>
            <View style={styles.buttonContainer}>
              <WhiteButton
                text="RESET PASSWORD"
                onPress={this.resetPassword}
                isLoading={this.state.isLoading}
                disabled={this.state.username.length === 0}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ForgotCredentialsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default ForgotCredentialsScreen;
