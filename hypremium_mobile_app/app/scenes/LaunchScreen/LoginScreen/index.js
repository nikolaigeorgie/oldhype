import React, { PureComponent } from 'react';
import {
  Animated,
  AsyncStorage,
  PushNotificationIOS,
  Keyboard,
} from 'react-native';
import { Answers } from 'react-native-fabric';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TouchID from 'react-native-touch-id';
import * as Keychain from 'react-native-keychain';
import { Navigation } from 'react-native-navigation';
import { signInUser } from '../../../redux/Core/actions';
import { configurePushNotification } from '../../../config/PushNotifications';
import { configureCrashlytics } from '../../../lib/utils/UserUtils';
import {
  getDeviceTokens,
  submitDeviceToken,
} from '../../../redux/User/Data/actions';
import { fetchUserNotifications } from '../../../redux/Notifications/actions';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { twoButtonAlert, oneButtonAlert } from '../../../lib/utils/AlertUtils';
import { Routes } from '../../../navigation/NavigationRouter/RouteActions';
import { startTabBar } from '../../../navigation/NavigationRouter/RouteActions/TabBar';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { refreshTokensIfNecessary } from '../../../redux/User/SellerProfiles/actions';
import LoginScreenView from './Views';
import { registerIntercomUser } from '../../../lib/utils/supportUtils';

const ASK_PERMISSION = true;
const TOUCH_ID_DELAY = 600;

class LoginScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      username: '',
      password: '',
      opacity: new Animated.Value(1),
      loading: false,
      authenticationType: null,
      fullLoaderIsVisible: false,
      touchIdSuccess: true,
      componentName: '',
      componentId: '',
      signInButtonsInView: false,
    };

    this.updateUsername = this.updateUsername.bind(this);
    this.loginPressed = this.loginPressed.bind(this);
    this.setupAuthentication = this.setupAuthentication.bind(this);
    this.requestTouchFaceId = this.requestTouchFaceId.bind(this);
    this.handleTouchIdButtonPress = this.handleTouchIdButtonPress.bind(this);
    this.requestAuthentication = this.requestAuthentication.bind(this);
    this.loginWithTouchId = this.loginWithTouchId.bind(this);
    this.updatePassword = this.updatePassword.bind(this);
    this.toggleFullScreenLoader = this.toggleFullScreenLoader.bind(this);
    this.setBiometryType = this.setBiometryType.bind(this);
    this.catchFailedSetBiometryType = this.catchFailedSetBiometryType.bind(
      this,
    );
    this.popBack = this.popBack.bind(this);
    this.navigateToTabBar = this.navigateToTabBar.bind(this);
    this.segueToForgotPasswordScreen = this.segueToForgotPasswordScreen.bind(
      this,
    );
    this.count = this.props.count;
    this.isBackgroundNotification = false;
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    trackScreenView('loginScreen');
    TouchID.isSupported()
      .then(this.setBiometryType)
      .catch(this.catchFailedSetBiometryType);

    setTimeout(async () => {
      this.toggleSignInButtonsVisibility();
    }, TOUCH_ID_DELAY);
  }

  // IDE is unable to see the below component is being used by Navigation.
  // eslint-disable-next-line react/sort-comp
  componentDidAppear(routingProps) {
    const { componentName, componentId } = routingProps;
    this.setState({ componentName, componentId });
  }

  toggleSignInButtonsVisibility() {
    this.setState({ signInButtonsInView: !this.state.signInButtonsInView });
  }

  segueToForgotPasswordScreen() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ForgotCredentialsScreen,
      },
    });
  }

  async setupAuthentication() {
    const { username, password } = this.state;
    Keychain.setGenericPassword(username, password);
    await AsyncStorage.setItem('authenticatedLogin', username);
    this.navigateToTabBar();
  }

  toggleFullScreenLoader() {
    this.setState({ fullLoaderIsVisible: !this.state.fullLoaderIsVisible });
  }

  catchFailedSetBiometryType() {
    this.setState({ authenticationType: null });
  }

  setBiometryType(biometryType) {
    this.setState({ authenticationType: biometryType });
  }

  navigateToTabBar() {
    Animated.timing(this.state.opacity, {
      toValue: 0,
      useNativeDriver: true,
    }).start(async () => {
      await this.requestPushNotifications();
      registerIntercomUser(this.props.user);
      startTabBar(this.count, this.isBackgroundNotification);
    });
  }

  async requestTouchFaceId() {
    const { username } = this.state;
    const authenticatedLogin = await AsyncStorage.getItem('authenticatedLogin');
    if (authenticatedLogin === username) return this.navigateToTabBar();

    return TouchID.isSupported()
      .then(biometryType => {
        if (biometryType === 'TouchID' || biometryType === 'FaceID') {
          this.requestAuthentication(biometryType, username);
        }
      })
      .catch(() => {
        this.navigateToTabBar();
      });
  }

  updateUsername(username) {
    this.setState({ username });
  }

  updatePassword(password) {
    this.setState({ password });
  }

  async requestPushNotifications() {
    try {
      await configurePushNotification(
        ASK_PERMISSION,
        token => this.registerDevice(token),
        notification => this.watchAndManageNotifications(notification),
      );
    } catch (err) {
      reportError(err);
    }
  }

  loginPressed() {
    if (this.state.loading) return;
    this.setState({ loading: true }, async () => {
      const { username, password } = this.state;
      const { dispatch } = this.props;

      try {
        const response = await dispatch(
          signInUser(username.toLowerCase(), password),
        );
        if (!response.success) {
          this.setState({ loading: false });
          oneButtonAlert('Sorry', 'Incorrect username or password.', {
            text: 'Continue',
            onPress: null,
          });
          return;
        }
        const {
          email,
          uuid,
          username: signedInUsername,
        } = this.props.user.data;
        configureCrashlytics(signedInUsername, email, uuid);
        Answers.logLogin('Username/Button Press', true);
        this.requestTouchFaceId();
      } catch (err) {
        this.setState({ loading: false });
        reportError(err);
      }
    });
  }

  async watchAndManageNotifications(notification) {
    const { dispatch, uuid } = this.props;
    notification.finish(PushNotificationIOS.FetchResult.NoData);

    if (notification.userInteraction) {
      this.count = this.props.count;
      this.isBackgroundNotification = true;
    }

    if (notification.message.includes('seller')) {
      this.props.dispatch(refreshTokensIfNecessary());
    }

    try {
      await dispatch(fetchUserNotifications({ uid: uuid }));
    } catch (err) {
      reportError(err);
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
      reportError(err);
    }
  }

  requestAuthentication(type, username) {
    return twoButtonAlert(
      'Authenticate.',
      `Would you like to use ${type} to login as ${username} in the future?`,
      { text: 'No', style: 'cancel', onPress: this.navigateToTabBar },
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
          const response = await dispatch(
            signInUser(username.toLowerCase(), password),
          );
          if (response.success) {
            const {
              email,
              uuid,
              username: signedInUsername,
            } = this.props.user.data;
            configureCrashlytics(signedInUsername, email, uuid);
            await this.setState({ fullLoaderIsVisible: false });
            Answers.logLogin('FaceID/TouchID', true);
            this.navigateToTabBar();
          } else {
            this.setState({ fullLoaderIsVisible: false, touchIdSuccess: true });
          }
        })
        .catch(() => {
          this.setState({ fullLoaderIsVisible: false, touchIdSuccess: true });
        });
    };

    return Keychain.getGenericPassword().then(credentials => {
      const { username, password } = credentials;

      TouchID.isSupported().then(() => {
        login(username, password);
      });
    });
  }

  async handleTouchIdButtonPress() {
    Keyboard.dismiss();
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

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <LoginScreenView
        isLoading={this.state.loading}
        componentId={this.props.componentId}
        segueToForgotPasswordScreen={this.segueToForgotPasswordScreen}
        toggleFullScreenLoader={this.toggleFullScreenLoader}
        // SignInButtons
        signInButtonsInView={this.state.signInButtonsInView}
        authenticationType={this.state.authenticationType}
        handleTouchIdButtonPress={this.handleTouchIdButtonPress}
        parentComponentName={this.state.componentName}
        parentComponentId={this.state.componentId}
        fullLoaderIsVisible={this.state.fullLoaderIsVisible}
        touchIdSuccess={this.state.touchIdSuccess}
        // Text fields
        usernameValue={this.state.username}
        onChangeTextUsername={this.updateUsername}
        passwordValue={this.state.password}
        onChangeTextPassword={this.updatePassword}
        // Login button
        loginPressed={this.loginPressed}
        loginButtonDisabled={this.state.password.length < 7}
      />
    );
  }
}

const mapStateToProps = state => ({
  count: state.notifications.unviewed,
  uuid: state.user.data.uuid,
  user: state.user,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

LoginScreen.propTypes = {
  count: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  user: PropTypes.shape({
    data: PropTypes.shape({
      email: PropTypes.string,
      uuid: PropTypes.string,
      username: PropTypes.string,
      fullName: PropTypes.string,
    }),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(LoginScreen);
