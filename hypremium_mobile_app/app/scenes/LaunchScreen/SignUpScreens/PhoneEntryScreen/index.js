import React, { PureComponent } from 'react';
import { View, TextInput, Image, AsyncStorage } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import NewLaunchScreenNavBar from '../../../../components/Base/NavBars/LaunchScreenNavBar/index';
import {
  formatPhoneNumber,
  onlyDigitsRegex,
  unformatPhoneNumber,
} from '../../../../lib/utils/StringFormattingUtils';
import styles from './styles';
import { initAuthFlow, signIn } from '../../../../lib/AmplifyUtils/index';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import DarkTextButton from '../../../../components/Base/Buttons/DarkTextButton/index';
import { Images } from '../../../../themes';

class PhoneEntryScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      phoneNumber: '',
      loading: false,
    };

    this.onChangePhoneNumber = this.onChangePhoneNumber.bind(this);
    this.initUserAndNavigate = this.initUserAndNavigate.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
    Navigation.events().bindComponent(this);
  }

  // eslint-disable-next-line react/sort-comp
  componentDidAppear() {
    this.phoneNumberInputRef.focus();
  }

  onChangePhoneNumber(number) {
    if (number.length === 1 && !onlyDigitsRegex.test(number)) return;
    let phoneNumber = unformatPhoneNumber(number).slice(0, 10);
    if (number.length === 5) {
      phoneNumber = phoneNumber.slice(0, 2);
    }
    this.setState({ phoneNumber });
  }

  async initUserAndNavigate(phoneNumber) {
    await initAuthFlow(phoneNumber);
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.CodeVerificationScreen,
        passProps: {},
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  async nextPressed() {
    this.setState({ loading: true });
    const user = JSON.parse(await AsyncStorage.getItem('TempAuthCreds'));
    const phoneNumber = `+1${this.state.phoneNumber.slice(0, 10)}`;

    try {
      /*
        IF confirmed user already exists and details are stored in AsyncStorage,
        navigate to username and password sign up screen.
        ELSE, create new temp user and go to phone verification screen.
      */
      if (user && user.attributes.phone_number === phoneNumber) {
        await signIn(user.username, user.password);
        this.setState({ loading: false });
        Navigation.push(this.props.componentId, {
          component: {
            name: Routes.SignUpPersonalDetailsScreen,
          },
        });
      } else {
        this.initUserAndNavigate(phoneNumber);
      }
    } catch (err) {
      /*
        If we catch specific user errors, create new temp user and go to phone verification screen.
      */
      const { code } = err;
      if (
        code === 'UserNotConfirmedException' ||
        code === 'UserNotFoundException'
      ) {
        this.initUserAndNavigate(phoneNumber);
      }
      reportError(err);
      this.setState({ loading: false });
    }
  }

  render() {
    return (
      <View style={styles.containerView}>
        <NewLaunchScreenNavBar
          text="PHONE VERIFICATION"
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
        <View style={styles.textInputContainer}>
          <TextInput
            value={formatPhoneNumber(this.state.phoneNumber)}
            onChangeText={this.onChangePhoneNumber}
            style={styles.TEMP_TEXT_INPUT}
            selectionColor="#000"
            keyboardType="phone-pad"
            textAlign="center"
            placeholder="Phone Number"
            returnKeyType="next"
            onSubmitEditing={this.nextPressed}
            keyboardAppearance="dark"
            maxLength={14}
            ref={ref => {
              this.phoneNumberInputRef = ref;
            }}
            contextMenuHidden
          />
          <View style={styles.buttonContainer}>
            <DarkTextButton
              onPress={this.nextPressed}
              buttonText="Send Code"
              loading={this.state.loading}
              disabled={this.state.phoneNumber.length !== 10}
            />
          </View>
        </View>
      </View>
    );
  }
}

PhoneEntryScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(PhoneEntryScreen);
