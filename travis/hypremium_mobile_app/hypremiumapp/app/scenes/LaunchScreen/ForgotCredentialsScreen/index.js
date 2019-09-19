import React, { PureComponent } from 'react';
import { Text, View, Keyboard } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import MaterialTextField from '../../../components/Base/TextInputs/MaterialTextField';
import NewLaunchScreenNavBar from '../../../components/Base/NavBars/LaunchScreenNavBar';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { resetPasswordCodeTrigger } from '../../../lib/AmplifyUtils';

const KEYBOARD_HIDING_ANIMATION = 300;
const segueBack = () => {
  Keyboard.dismiss();
  setTimeout(() => NavigationActions.pop(), KEYBOARD_HIDING_ANIMATION);
};

class ForgotCredentialsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      blurb: 'A verification code will be sent to your phone number.',
      isLoading: false,
    };

    this.resetPassword = this.resetPassword.bind(this);
  }

  componentDidMount() {
    trackScreenView('forgotCredentialsScreen');
  }

  updateEmailText(email) {
    this.setState({ email });
  }

  async resetPassword() {
    this.setState({ isLoading: true });
    try {
      await resetPasswordCodeTrigger(this.state.email);
      this.setState({ isLoading: false });
      NavigationActions.verifyCodeScreen({
        isUserSignUp: false,
        username: this.state.email,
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
      <View style={styles.containerView}>
        <NewLaunchScreenNavBar text="FORGOT PASSWORD" onPress={segueBack} />
        <View style={styles.mainContent}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>Hypremium.</Text>
          </View>
          <View style={styles.textAndBlurbContainer}>
            <MaterialTextField
              placeholder="Email or Username"
              onChangeText={email => this.updateEmailText(email)}
              value={this.state.email}
              autoFocus
              autoCorrect={false}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Text style={styles.descriptionText}>{this.state.blurb}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <WhiteButton
              text="RESET PASSWORD"
              onPress={this.resetPassword}
              isLoading={this.state.isLoading}
              disabled={this.state.email.length === 0}
            />
          </View>
        </View>
      </View>
    );
  }
}

export default ForgotCredentialsScreen;
