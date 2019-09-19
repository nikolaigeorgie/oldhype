import React, { PureComponent } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  AsyncStorage,
} from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import * as Keychain from 'react-native-keychain';
import TouchID from 'react-native-touch-id';
import { Navigation } from 'react-native-navigation';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import { signInUser } from '../../../redux/Core/actions';
import { configureCrashlytics } from '../../../lib/utils/UserUtils';
import WideButtonWithImage from '../../../components/Base/Buttons/WideButtonWithImage';
import NewLaunchScreenNavBar from '../../../components/Base/NavBars/LaunchScreenNavBar';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';
import SignInButtons from '../../../components/SignInButtons';
import { Images } from '../../../themes';
import styles from './styles';
import FullScreenSpinningLoader from '../../../components/Lottie/Loaders/FullScreenSpinningLoader';
import { Routes } from '../../../navigation/NavigationRouter/RouteActions';
import { startTabBar } from '../../../navigation/NavigationRouter/RouteActions/TabBar';

const BUTTON_ANIMATE_IN_TIMEOUT = 300;

class NewSignUpScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      authenticationType: null,
      touchIdSuccess: true,
      fullLoaderIsVisible: false,
      signInButtonsInView: false,
      componentName: '',
      componentId: '',
    };

    this.toggleFullScreenLoader = this.toggleFullScreenLoader.bind(this);
    this.handleTouchIdButtonPress = this.handleTouchIdButtonPress.bind(this);
    this.loginWithTouchId = this.loginWithTouchId.bind(this);
    this.setBiometryType = this.setBiometryType.bind(this);
    this.catchFailedSetBiometryType = this.catchFailedSetBiometryType.bind(
      this,
    );
    this.navigateToTermsOfService = this.navigateToTermsOfService.bind(this);
    this.navigateToPrivacyPolicy = this.navigateToPrivacyPolicy.bind(this);
    this.navigateToPhoneEntry = this.navigateToPhoneEntry.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    trackScreenView('NewSignUpScreen');
    TouchID.isSupported()
      .then(this.setBiometryType)
      .catch(this.catchFailedSetBiometryType);
    setTimeout(
      () => this.toggleSignInButtonsVisibility(),
      BUTTON_ANIMATE_IN_TIMEOUT,
    );
  }

  setBiometryType(biometryType) {
    this.setState({ authenticationType: biometryType });
  }

  toggleSignInButtonsVisibility() {
    this.setState({ signInButtonsInView: true });
  }
  catchFailedSetBiometryType() {
    this.setState({ authenticationType: null });
  }

  componentDidAppear(routingProps) {
    const { componentName, componentId } = routingProps;
    this.setState({ componentName, componentId });
  }

  toggleFullScreenLoader() {
    this.setState({ fullLoaderIsVisible: !this.state.fullLoaderIsVisible });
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
          this.setState({ fullLoaderIsVisible: false, touchIdSuccess: true });
          startTabBar(this.props.count);
        })
        .catch(() => {
          this.setState({ fullLoaderIsVisible: false });
        });
    };

    return Keychain.getGenericPassword().then(credentials => {
      const { username, password } = credentials;

      TouchID.isSupported()
        .then(() => {
          login(username, password);
        })
        .catch(() => {
          startTabBar(this.props.count);
        });
    });
  }

  async handleTouchIdButtonPress() {
    AsyncStorage.getItem('authenticatedLogin').then(authenticatedLogin => {
      if (!authenticatedLogin) {
        return oneButtonAlert(
          'Authentication.',
          'Neither TouchID nor FaceID is setup, log in first to set it up.',
          { text: 'OK' },
        );
      }
      return this.loginWithTouchId();
    });
  }

  navigateToTermsOfService() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.TermsOfService,
      },
    });
  }

  navigateToPrivacyPolicy() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.PrivacyPolicy,
      },
    });
  }

  navigateToPhoneEntry() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.PhoneEntryScreen,
      },
    });
  }

  render() {
    const { fullLoaderIsVisible, touchIdSuccess } = this.state;
    return (
      <View style={styles.containerView}>
        <FullScreenSpinningLoader
          isVisible={fullLoaderIsVisible}
          showLoader={touchIdSuccess}
        />
        <StatusBar hidden={false} />
        <NewLaunchScreenNavBar
          text="SIGN UP"
          componentId={this.props.componentId}
        />
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Hypremium.</Text>
        </View>
        <View style={styles.mainButtonsContainer}>
          <WideButtonWithImage
            text="Create Account"
            rightImage={Images.rightArrowIcon}
            imageWidth={17}
            fontSize={16}
            height={53}
            onPress={this.navigateToPhoneEntry}
          />
          <View style={styles.horizontalLine} />
          <SignInButtons
            login={this.handleTouchIdButtonPress}
            authenticationType={this.state.authenticationType}
            inView={this.state.signInButtonsInView}
            toggleFullScreenLoader={this.toggleFullScreenLoader}
            parentComponentName={this.state.componentName}
            parentComponentId={this.state.componentId}
            isLogin={false}
          />
        </View>
        <View style={styles.blurbTextContainer}>
          <Text style={styles.notRegisteredText}>
            By creating an account, you are agreeing
          </Text>
          <View style={styles.ppAndTosContainer}>
            <Text style={styles.notRegisteredText}>to our </Text>
            <TouchableOpacity onPress={this.navigateToPrivacyPolicy}>
              <Text style={[styles.notRegisteredText, { fontWeight: 'bold' }]}>
                Privacy Policy
              </Text>
            </TouchableOpacity>
            <Text style={styles.notRegisteredText}> / </Text>
            <TouchableOpacity onPress={this.navigateToTermsOfService}>
              <Text style={[styles.notRegisteredText, { fontWeight: 'bold' }]}>
                Terms of Service
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
}

NewSignUpScreen.propTypes = {
  count: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  user: PropTypes.shape({
    email: PropTypes.string,
    uuid: PropTypes.string,
    username: PropTypes.string,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  user: state.user.data,
  count: state.notifications.unviewed,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewSignUpScreen);
