import React, { PureComponent } from 'react';
import {
  Text,
  View,
  TextInput,
  Image,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import NewLaunchScreenNavBar from '../../../../components/Base/NavBars/LaunchScreenNavBar/index';
import styles from './styles';
import DigitTextField from '../../../../components/Base/TextInputs/DigitTextField/index';
import { confirmAuthFlow } from '../../../../lib/AmplifyUtils/index';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import {
  errorMessage,
  reportError,
} from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import DarkTextButton from '../../../../components/Base/Buttons/DarkTextButton/index';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader/index';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { onlyDigitsRegex } from '../../../../lib/utils/StringFormattingUtils';
import { Images } from '../../../../themes';

const renderLoadingAnimation = () => (
  <View style={styles.loadingContainer}>
    <SpinningCircleLoader isDark />
  </View>
);

const VERIFICATION_CODE_LENGTH = 6;

class CodeVerificationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      verificationCode: '',
      loading: false,
    };

    this.digitPressed = this.digitPressed.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
    Navigation.events().bindComponent(this);
  }

  // IDE is unable to see the below component is being used by Navigation.
  componentDidAppear() {
    this.codeEntryInputRef.focus();
  }

  async nextPressed() {
    const { dispatch, isUserSignUp, username } = this.props;
    const { verificationCode } = this.state;

    try {
      this.setState({ loading: true });
      if (isUserSignUp) {
        const response = await confirmAuthFlow(verificationCode, dispatch);
        if (!response.success) {
          oneButtonAlert('Sorry', errorMessage(response.message), {
            text: 'Continue',
            onPress: null,
          });
          this.setState({ loading: false, verificationCode: '' });
          return;
        }
      } else {
        this.setState({ loading: false });
        Navigation.push(this.props.componentId, {
          component: {
            name: Routes.NewPasswordEntryScreen,
            passProps: {
              verificationCode,
              username,
            },
          },
        });

        return;
      }

      this.setState({ loading: false });
      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SignUpPersonalDetailsScreen,
        },
      });
    } catch (err) {
      this.setState({ loading: false });
      reportError(err);
    }
  }

  digitPressed(verificationCode) {
    if (
      verificationCode.length > 0 &&
      !onlyDigitsRegex.test(verificationCode)
    ) {
      return;
    }

    if (verificationCode.length === VERIFICATION_CODE_LENGTH) {
      this.setState({ verificationCode }, () => this.nextPressed());
    } else if (verificationCode.length < VERIFICATION_CODE_LENGTH) {
      this.setState({ verificationCode });
    }
  }

  renderDigitEntryFields() {
    return (
      <View style={styles.digitContainer}>
        <TextInput
          value={this.state.verificationCode}
          onChangeText={this.digitPressed}
          keyboardType="phone-pad"
          keyboardAppearance="dark"
          maxLength={VERIFICATION_CODE_LENGTH}
          ref={ref => {
            this.codeEntryInputRef = ref;
          }}
          style={styles.hiddenTextInput}
          caretHidden
          contextMenuHidden
        />
        <DigitTextField
          digit={this.state.verificationCode[0]}
          placeholder=""
          leftDigit
        />
        <DigitTextField digit={this.state.verificationCode[1]} placeholder="" />
        <DigitTextField
          digit={this.state.verificationCode[2]}
          placeholder=""
          rightDigit
        />
        <View style={styles.hyphenTextContainer}>
          <Text style={styles.hyphenText}>-</Text>
        </View>
        <DigitTextField
          digit={this.state.verificationCode[3]}
          placeholder=""
          leftDigit
        />
        <DigitTextField digit={this.state.verificationCode[4]} placeholder="" />
        <DigitTextField
          digit={this.state.verificationCode[5]}
          placeholder=""
          rightDigit
        />
      </View>
    );
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.containerView}>
          <NewLaunchScreenNavBar
            text="CODE VERIFICATION"
            showBackArrow
            componentId={this.props.componentId}
          />
          <View style={styles.headerContainer} />
          <View style={styles.logoContainer}>
            <Image
              source={Images.logoSquare}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.mainContainer}>
            {this.state.loading
              ? renderLoadingAnimation()
              : this.renderDigitEntryFields()}
            <View style={styles.buttonContainer}>
              <DarkTextButton
                onPress={this.nextPressed}
                buttonText="Submit Code"
                disabled={
                  this.state.verificationCode.length !==
                    VERIFICATION_CODE_LENGTH || this.state.loading
                }
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

CodeVerificationScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  isUserSignUp: PropTypes.bool,
  username: PropTypes.string,
  componentId: PropTypes.string.isRequired,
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
