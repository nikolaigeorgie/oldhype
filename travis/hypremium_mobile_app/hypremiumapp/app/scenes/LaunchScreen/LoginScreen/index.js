import React, { PureComponent } from 'react';
import {
  Text,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  Dimensions,
  StatusBar,
  AsyncStorage,
  PushNotificationIOS,
} from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TouchID from 'react-native-touch-id';
import * as Keychain from 'react-native-keychain';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { reportError } from '../../../redux/Errors/actions';
import NewLaunchScreenNavBar from '../../../components/Base/NavBars/LaunchScreenNavBar';
import MaterialTextField from '../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import { Images, Scaled } from '../../../themes';
import ForgotCredentialsButton from './ForgotCredentialsButton';
import { signInUser } from '../../../redux/Core/actions';
import { configurePushNotification } from '../../../config/PushNotifications';
import { configureCrashlytics } from '../../../lib/utils/UserUtils';
import {
  getNotifications,
  getDeviceTokens,
  submitDeviceToken,
} from '../../../redux/User/Data/actions';
import SignInButtons from '../../../components/SignInButtons';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import AnimatedButton from '../../../components/Base/Buttons/AnimatedButton';
import styles from './styles';
import { refreshUser } from '../../../lib/UserApi';
import { twoButtonAlert, oneButtonAlert } from '../../../lib/utils/AlertUtils';
import FullScreenSpinningLoader from '../../../components/Lottie/Loaders/FullScreenSpinningLoader';

const screenWidth = Dimensions.get('window').width;
const USERNAME_PASSWORD_BOTTOM = 0;
const ASK_PERMISSION = true;
const TOUCH_ID_DELAY = 600;
const ANIMATION_STIFFNESS = 220;
const ANIMATION_DAMPING = 20;

const segueToForgotPasswordScreen = () => {
  Keyboard.dismiss();
  setTimeout(() => NavigationActions.forgotCredentialsScreen(), 300);
};

class LoginScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      username: '',
      password: '',
      passwordInView: false,
      keyboardVisible: false,
      loading: false,
      disableClicks: false,
      authenticationType: null,
      fullLoaderIsVisible: false,
      touchIdSuccess: true,
    };
    this.offsetFieldsViewX = new Animated.Value(0);
    this.hidePasswordView = this.hidePasswordView.bind(this);
    this.showPasswordView = this.showPasswordView.bind(this);
    this.updateUsername = this.updateUsername.bind(this);
    this.keyboardDidShow = this.keyboardDidShow.bind(this);
    this.keyboardDidHide = this.keyboardDidHide.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
    this.loginPressed = this.loginPressed.bind(this);
    this.setupAuthentication = this.setupAuthentication.bind(this);
    this.requestTouchFaceId = this.requestTouchFaceId.bind(this);
    this.handleTouchIdButtonPress = this.handleTouchIdButtonPress.bind(this);
    this.requestAuthentication = this.requestAuthentication.bind(this);
    this.loginWithTouchId = this.loginWithTouchId.bind(this);
    this.renderFacebookOrNextView = this.renderFacebookOrNextView.bind(this);
    this.updatePassword = this.updatePassword.bind(this);
    this.toggleFullScreenLoader = this.toggleFullScreenLoader.bind(this);
  }

  componentWillMount() {
    Keyboard.dismiss();
    this.keyboardDidShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardDidShow,
    );
    this.keyboardDidHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardDidHide,
    );
    TouchID.isSupported()
      .then(biometryType => {
        this.setState({ authenticationType: biometryType });
      })
      .catch(() => this.setState({ authenticationType: null }));
  }

  componentDidMount() {
    trackScreenView('loginScreen');
    setTimeout(async () => {
      const authenticatedLogin = await AsyncStorage.getItem(
        'authenticatedLogin',
      );
      this.setState({ disableClicks: false });
      if (authenticatedLogin) {
        this.loginWithTouchId();
      }
    }, TOUCH_ID_DELAY);
  }

  componentWillUnmount() {
    this.keyboardDidShowListener.remove();
    this.keyboardDidHideListener.remove();
  }

  async setupAuthentication() {
    const { username, password } = this.state;
    Keychain.setGenericPassword(username, password);
    await AsyncStorage.setItem('authenticatedLogin', username);
    NavigationActions.tabbar();
  }

  toggleFullScreenLoader() {
    this.setState({ fullLoaderIsVisible: !this.state.fullLoaderIsVisible });
  }

  async requestTouchFaceId() {
    const { username } = this.state;
    const authenticatedLogin = await AsyncStorage.getItem('authenticatedLogin');
    if (authenticatedLogin === username) return NavigationActions.tabbar();

    return TouchID.isSupported()
      .then(biometryType => {
        if (biometryType === 'TouchID' || biometryType === 'FaceID') {
          this.requestAuthentication(biometryType, username);
        }
      })
      .catch(() => {
        NavigationActions.tabbar();
      });
  }

  keyboardDidShow() {
    this.setState({ keyboardVisible: true });
  }

  keyboardDidHide() {
    this.setState({ keyboardVisible: false });
  }

  updateUsername(username) {
    this.setState({ username });
  }

  updatePassword(password) {
    this.setState({ password });
  }

  showPasswordView() {
    Animated.spring(this.offsetFieldsViewX, {
      toValue: -screenWidth * 1.5,
      stiffness: ANIMATION_STIFFNESS,
      damping: ANIMATION_DAMPING,
    }).start();
    this.setState({ passwordInView: true });
    // Necessary timeout to not hide keyboard mid animation, and maintain ref
    // If this focus is called at end of animation, keyboard is already animating down
    setTimeout(() => this.passwordField.refs.passwordFieldRef.focus(), 500);
  }

  hidePasswordView() {
    Animated.spring(this.offsetFieldsViewX, {
      toValue: 0,
      stiffness: ANIMATION_STIFFNESS,
      damping: ANIMATION_DAMPING,
    }).start();
    this.setState({ passwordInView: false });
    // See comment in showPasswordView for setTimeout explanation
    setTimeout(() => this.usernameField.refs.usernameFieldRef.focus(), 500);
  }

  nextPressed() {
    return this.showPasswordView();
  }

  async requestPushNotifications() {
    try {
      await configurePushNotification(
        ASK_PERMISSION,
        token => this.registerDevice(token),
        notification => this.watchAndManageNotifications(notification),
      );
    } catch (err) {
      await this.props.dispatch(reportError(err));
    }
  }

  loginPressed() {
    if (this.state.loading) return;
    this.setState({ loading: true }, async () => {
      const { username, password } = this.state;
      const { dispatch } = this.props;

      try {
        await dispatch(signInUser(username.toLowerCase(), password));
        const { email, uuid, username: signedInUsername } = this.props.user;
        configureCrashlytics(signedInUsername, email, uuid);
        await this.requestPushNotifications();
        this.requestTouchFaceId();
      } catch (err) {
        this.setState({ loading: false });
        const error = err.message ? err.message : err;
        console.log(error);
        await dispatch(reportError(error));
      }
    });
  }

  async watchAndManageNotifications(notification) {
    const { dispatch, uuid } = this.props;
    notification.finish(PushNotificationIOS.FetchResult.NoData);

    if (notification.userInteraction) {
      NavigationActions.profileNotifications();
    }

    if (notification.message.includes('seller')) {
      await refreshUser(dispatch);
    }

    try {
      await dispatch(getNotifications(uuid));
    } catch (err) {
      await dispatch(reportError(err));
    }
  }

  async registerDevice(token) {
    const { uuid, dispatch } = this.props;
    try {
      let { device_tokens: deviceTokens } = await dispatch(
        getDeviceTokens(uuid),
      );
      if (!deviceTokens) {
        deviceTokens = [];
      }
      if (deviceTokens.includes(token[0])) return;
      await AsyncStorage.setItem('device_token', token[0]);
      deviceTokens.push(token[0]);
      await dispatch(submitDeviceToken(uuid, deviceTokens));
    } catch (err) {
      await dispatch(reportError(err.message));
    }
  }

  requestAuthentication(type, username) {
    return twoButtonAlert(
      'Authenticate.',
      `Would you like to use ${type} to login as ${username} in the future?`,
      { text: 'No', style: 'cancel', onPress: NavigationActions.tabbar },
      { text: 'Yes', onPress: () => this.setupAuthentication(type) },
    );
  }

  loginWithTouchId() {
    const { dispatch } = this.props;
    this.setState({ touchIdSuccess: false, fullLoaderIsVisible: true });
    const login = (username, password) => {
      TouchID.authenticate(`to login as ${username}`)
        .then(async () => {
          this.setState({ touchIdSuccess: true });
          await dispatch(signInUser(username.toLowerCase(), password));
          const { email, uuid, username: signedInUsername } = this.props.user;
          configureCrashlytics(signedInUsername, email, uuid);
          await this.setState({ fullLoaderIsVisible: false });
          NavigationActions.tabbar();
        })
        .catch(() => {
          this.setState({ fullLoaderIsVisible: false, touchIdSuccess: true });
        });
    };

    return Keychain.getGenericPassword().then(credentials => {
      const { username, password } = credentials;

      TouchID.isSupported()
        .then(() => {
          login(username, password);
        })
        .catch(() => {
          NavigationActions.tabbar();
        });
    });
  }

  async handleTouchIdButtonPress() {
    const authenticatedLogin = await AsyncStorage.getItem('authenticatedLogin');
    if (!authenticatedLogin) {
      return oneButtonAlert(
        'Authentication.',
        'Neither TouchID nor FaceID is setup, log in first to set it up.',
        { text: 'OK' },
      );
    }
    return this.loginWithTouchId();
  }

  renderUsernameView() {
    return (
      <Animated.View
        style={{
          transform: [{ translateX: this.offsetFieldsViewX }],
          position: 'absolute',
          bottom: USERNAME_PASSWORD_BOTTOM,
          zIndex: 2,
          width: '100%',
          alignItems: 'center',
        }}
      >
        <ForgotCredentialsButton
          visible={this.state.keyboardVisible}
          onPress={segueToForgotPasswordScreen}
        />
        <MaterialTextField
          placeholder="Enter Username or Email"
          ref={ref => {
            this.usernameField = ref;
          }}
          refInner="usernameFieldRef"
          rightImage={Images.rightArrowIcon}
          value={this.state.username}
          onChangeText={this.updateUsername}
          onPressIcon={this.showPasswordView}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="next"
          width={screenWidth * 0.85}
          onSubmitEditing={this.showPasswordView}
          keyboardType="email-address"
        />
      </Animated.View>
    );
  }

  renderFacebookOrNextView() {
    const { keyboardVisible, username, authenticationType } = this.state;

    return (
      <Animated.View
        style={{
          transform: [{ translateX: this.offsetFieldsViewX }],
          flex: 1,
          zIndex: 2,
          width: screenWidth * 0.85,
          alignItems: 'center',
        }}
      >
        <View
          style={[
            styles.nextButtonContainer,
            { zIndex: keyboardVisible ? 1 : 0 },
          ]}
        >
          <AnimatedButton
            onPress={this.nextPressed}
            inView={keyboardVisible}
            disabled={keyboardVisible && username === ''}
          />
        </View>
        <SignInButtons
          inView={!keyboardVisible}
          authenticationType={authenticationType}
          login={this.handleTouchIdButtonPress}
          toggleFullScreenLoader={this.toggleFullScreenLoader}
        />
      </Animated.View>
    );
  }

  renderLoginButton() {
    return (
      <Animated.View
        style={{
          transform: [{ translateX: this.offsetFieldsViewX }],
          position: 'absolute',
          top: Scaled.screen.height * 0.041,
          right: -screenWidth * 1.23,
          zIndex: 2,
        }}
      >
        <WhiteButton
          text="LOGIN"
          onPress={this.loginPressed}
          isLoading={this.state.loading}
          disabled={this.state.password.length < 7}
        />
      </Animated.View>
    );
  }

  renderPasswordView() {
    return (
      <Animated.View
        style={{
          transform: [{ translateX: this.offsetFieldsViewX }],
          position: 'absolute',
          bottom: USERNAME_PASSWORD_BOTTOM,
          right: -screenWidth * 1.5,
          zIndex: 2,
        }}
      >
        <MaterialTextField
          ref={ref => {
            this.passwordField = ref;
          }}
          refInner="passwordFieldRef"
          placeholder="Enter Password"
          value={this.state.password}
          onChangeText={this.updatePassword}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={this.loginPressed}
        />
      </Animated.View>
    );
  }

  render() {
    const { fullLoaderIsVisible, disableClicks, touchIdSuccess } = this.state;
    return (
      <View style={{ flex: 1 }}>
        <FullScreenSpinningLoader
          isVisible={fullLoaderIsVisible}
          showLoader={touchIdSuccess}
        />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.containerView}>
            <StatusBar hidden={false} />
            <NewLaunchScreenNavBar
              text="LOGIN"
              onPress={
                this.state.passwordInView
                  ? this.hidePasswordView
                  : NavigationActions.pop
              }
            />
            <View style={styles.logoContainer}>
              <Text style={styles.logo}>Hypremium.</Text>
            </View>
            <View style={styles.fieldsContainerWrapper}>
              <View style={styles.fieldsContainer}>
                {this.renderPasswordView()}
                {this.renderUsernameView()}
              </View>
              <View style={styles.horizontalLine} />
              <View style={styles.facebookButtonContainer}>
                {this.renderFacebookOrNextView()}
                {this.renderLoginButton()}
              </View>
            </View>
            <View style={styles.buttonsContainer}>
              <Text style={styles.notRegisteredText}>Not Registered?</Text>
              <WhiteButton
                text="CREATE ACCOUNT"
                onPress={NavigationActions.signUpScreen}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
        {disableClicks && <View style={styles.overlay} />}
      </View>
    );
  }
}

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  user: state.user.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

LoginScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  user: PropTypes.shape({
    email: PropTypes.string,
    uuid: PropTypes.string,
    username: PropTypes.string,
  }).isRequired,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(LoginScreen);
