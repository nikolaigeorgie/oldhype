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
import { Actions as NavigationActions } from 'react-native-router-flux';
import * as Keychain from 'react-native-keychain';
import TouchID from 'react-native-touch-id';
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

class NewSignUpScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      authenticationType: null,
      touchIdSuccess: true,
      fullLoaderIsVisible: false,
    };

    this.toggleFullScreenLoader = this.toggleFullScreenLoader.bind(this);
    this.handleTouchIdButtonPress = this.handleTouchIdButtonPress.bind(this);
    this.loginWithTouchId = this.loginWithTouchId.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewSignUpScreen');
    TouchID.isSupported()
      .then(biometryType => {
        this.setState({ authenticationType: biometryType });
      })
      .catch(() => this.setState({ authenticationType: null }));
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
          NavigationActions.tabbar();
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
          NavigationActions.tabbar();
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

  render() {
    const { fullLoaderIsVisible, touchIdSuccess } = this.state;
    return (
      <View style={styles.containerView}>
        <FullScreenSpinningLoader
          isVisible={fullLoaderIsVisible}
          showLoader={touchIdSuccess}
        />
        <StatusBar hidden={false} />
        <NewLaunchScreenNavBar text="SIGN UP" />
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
            onPress={NavigationActions.phoneEntryScreen}
          />
          <View style={styles.horizontalLine} />
          <SignInButtons
            login={this.handleTouchIdButtonPress}
            authenticationType={this.state.authenticationType}
            inView
            toggleFullScreenLoader={this.toggleFullScreenLoader}
          />
        </View>
        <View style={styles.blurbTextContainer}>
          <Text style={styles.notRegisteredText}>
            By creating an account, you are agreeing
          </Text>
          <View style={styles.ppAndTosContainer}>
            <Text style={styles.notRegisteredText}>to our </Text>
            <TouchableOpacity onPress={NavigationActions.privacyPolicyScreen}>
              <Text style={[styles.notRegisteredText, { fontWeight: 'bold' }]}>
                Privacy Policy
              </Text>
            </TouchableOpacity>
            <Text style={styles.notRegisteredText}> / </Text>
            <TouchableOpacity onPress={NavigationActions.termsOfServiceScreen}>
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

const mapStateToProps = state => ({
  user: state.user.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

NewSignUpScreen.propTypes = {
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
)(NewSignUpScreen);
