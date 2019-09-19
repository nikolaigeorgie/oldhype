import React, { PureComponent } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import NewLaunchScreenNavBar from '../../../../../components/Base/NavBars/LaunchScreenNavBar';
import { formatPhoneNumber } from '../../../../../lib/utils/StringFormattingUtils';
import styles from './styles';
import NumericKeyPad from '../../../../../components/Base/TextInputs/NumericKeyPad';
import PhoneNumberTextField from '../../../../../components/Base/TextInputs/PhoneNumberTextField';
import { initAuthFlow } from '../../../../../lib/AmplifyUtils';
import { reportError } from '../../../../../redux/Errors/actions';
import { Scaled } from '../../../../../themes';

const NUMBER_PAD_BOTTOM = Scaled.screen.height * 0.06157635;

class PhoneEntryScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      phoneNumber: '',
      formattedPhoneNumber: '',
      loading: false,
    };

    this.digitPressed = this.digitPressed.bind(this);
    this.deleteDigit = this.deleteDigit.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
  }

  async nextPressed() {
    this.setState({ loading: true });
    try {
      const phoneNumber = `+1${this.state.phoneNumber.slice(0, 10)}`;
      await initAuthFlow(phoneNumber);
      await this.setState({ loading: false });
      NavigationActions.verifyCodeScreen({
        phoneNumber: this.state.formattedPhoneNumber,
      });
    } catch (err) {
      await this.props.dispatch(reportError(err.message));
      this.setState({ loading: false });
    }
  }

  digitPressed(digit) {
    const phoneNumber = (this.state.phoneNumber + digit).slice(0, 10);
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);
    this.setState({ phoneNumber, formattedPhoneNumber });
  }

  deleteDigit() {
    const phoneNumberLength = this.state.phoneNumber.length;
    const phoneNumber = this.state.phoneNumber.slice(0, phoneNumberLength - 1);
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);
    this.setState({ phoneNumber, formattedPhoneNumber });
  }

  render() {
    return (
      <View style={styles.containerView}>
        <NewLaunchScreenNavBar text="PHONE VERIFICATION" />
        <View style={styles.mainContainer}>
          <View style={styles.headerTextContainer}>
            <View style={styles.subHeaderContainer}>
              <Text style={styles.text}>Welcome to</Text>
              <Text style={[styles.text, styles.textLogo]}> Hypremium.</Text>
            </View>
            <View style={styles.blurbContainer}>
              <Text style={styles.text}>Enter your mobile</Text>
              <Text style={styles.text}>number to continue</Text>
            </View>
          </View>
          <View style={styles.phoneNumberContainer}>
            <PhoneNumberTextField
              phoneNumber={this.state.formattedPhoneNumber}
              marginBottom={NUMBER_PAD_BOTTOM}
            />
          </View>
          <View style={styles.mainContentContainer}>
            <NumericKeyPad
              digitPressed={this.digitPressed}
              deleteDigit={this.deleteDigit}
            />
            <TouchableOpacity
              onPress={this.nextPressed}
              style={styles.nextButton}
              disabled={
                !(this.state.phoneNumber.length === 10) || this.state.loading
              }
            >
              <Text
                style={[
                  styles.nextButtonText,
                  {
                    color:
                      this.state.phoneNumber.length === 10 ? '#000' : '#ccc',
                  },
                ]}
              >
                Next
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
}

PhoneEntryScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(PhoneEntryScreen);
