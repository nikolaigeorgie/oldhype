import React, { PureComponent } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import NewLaunchScreenNavBar from '../../../../../components/Base/NavBars/LaunchScreenNavBar';
import styles from './styles';
import NumericKeyPad from '../../../../../components/Base/TextInputs/NumericKeyPad';
import DigitTextField from '../../../../../components/Base/TextInputs/DigitTextField';
import { confirmAuthFlow } from '../../../../../lib/AmplifyUtils';
import SimpleLoaderSmall from '../../../../../components/Lottie/SimpleLoaderSmall';
import { reportError } from '../../../../../redux/Errors/actions';

const renderLoadingAnimation = () => (
  <View style={styles.loadingContainer}>
    <SimpleLoaderSmall />
  </View>
);

class CodeVerificationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      verificationCode: '',
      loading: false,
    };

    this.digitPressed = this.digitPressed.bind(this);
    this.deleteDigit = this.deleteDigit.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
  }

  async nextPressed() {
    const { dispatch, isUserSignUp, username } = this.props;
    const { verificationCode } = this.state;

    try {
      this.setState({ loading: true });

      if (isUserSignUp) {
        await confirmAuthFlow(verificationCode, dispatch);
      } else {
        this.setState({ loading: false });
        NavigationActions.newPasswordEntryScreen({
          verificationCode,
          username,
        });
        return;
      }

      this.setState({ loading: false });
      NavigationActions.signUpEmailScreen();
    } catch (err) {
      this.setState({ loading: false });
      if (err && err.message) {
        await dispatch(reportError(err.message));
      } else {
        await dispatch(reportError("We're sorry, an error occurred."));
      }
    }
  }

  digitPressed(digit) {
    const CODE_LENGTH = 6;
    if (this.state.verificationCode.length === 5) {
      let verificationCode = this.state.verificationCode.slice();
      verificationCode += digit;
      this.setState({ verificationCode }, () => this.nextPressed());
    } else if (this.state.verificationCode.length < CODE_LENGTH) {
      let verificationCode = this.state.verificationCode.slice();
      verificationCode += digit;
      this.setState({ verificationCode });
    }
  }

  deleteDigit() {
    if (this.state.verificationCode.length > 0) {
      const verificationCode = this.state.verificationCode.slice(0, -1);
      this.setState({ verificationCode });
    }
  }

  renderDigitEntryFields() {
    return (
      <View style={styles.innerDigitsContainer}>
        <Text style={styles.digitsHeader}>enter code here</Text>
        <View style={styles.digitContainer}>
          <DigitTextField
            digit={this.state.verificationCode[0]}
            placeholder=""
          />
          <DigitTextField
            digit={this.state.verificationCode[1]}
            placeholder=""
          />
          <DigitTextField
            digit={this.state.verificationCode[2]}
            placeholder=""
          />
          <DigitTextField
            digit={this.state.verificationCode[3]}
            placeholder=""
          />
          <DigitTextField
            digit={this.state.verificationCode[4]}
            placeholder=""
          />
          <DigitTextField
            digit={this.state.verificationCode[5]}
            placeholder=""
          />
        </View>
      </View>
    );
  }

  render() {
    return (
      <View style={styles.containerView}>
        <NewLaunchScreenNavBar text="CODE VERIFICATION" showBackArrow />
        <View style={styles.mainContainer}>
          <View style={styles.headerTextContainer}>
            <View style={styles.headerInnerTextContainer}>
              <Text style={styles.text}>Please enter the code</Text>
              {this.props.isUserSignUp && (
                <Text style={styles.text}>
                  sent to {this.props.phoneNumber}
                </Text>
              )}
            </View>
          </View>
          <View style={styles.digitAndHeaderContainer}>
            {this.state.loading
              ? renderLoadingAnimation()
              : this.renderDigitEntryFields()}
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
                !(this.state.verificationCode.length === 6) ||
                this.state.loading
              }
            >
              <Text
                style={[
                  !(this.state.verificationCode.length === 6) ||
                  this.state.loading
                    ? styles.nextButtonText
                    : styles.nextButtonTextActive,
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

CodeVerificationScreen.propTypes = {
  phoneNumber: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  isUserSignUp: PropTypes.bool,
  username: PropTypes.string,
};

CodeVerificationScreen.defaultProps = {
  isUserSignUp: true,
  username: null,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(CodeVerificationScreen);
