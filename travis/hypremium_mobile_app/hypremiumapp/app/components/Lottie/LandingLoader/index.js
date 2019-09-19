import React, { PureComponent } from 'react';
import {
  Animated,
  PushNotificationIOS,
  View,
  AsyncStorage,
} from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import Video from 'react-native-video';
import { connect } from 'react-redux';
import lottieLoader from '../../../assets/Lottie/lottie-landing-loading.json';
import bottomLoader from '../../../assets/Lottie/bottom-loader-squares.json';
import styles from './styles';
import { reportError } from '../../../redux/Errors/actions';
import { configurePushNotification } from '../../../config/PushNotifications';
import backgroundDotAnimation from '../../../assets/Videos/backgroundDotAnimation.mp4';
import {
  submitDeviceToken,
  getDeviceTokens,
  getNotifications,
} from '../../../redux/User/Data/actions';
import { fetchUserData } from '../../../redux/store/bulk-loaders';
import { refreshUser } from '../../../lib/UserApi';
import { refreshBrands } from '../../../redux/Inventory/Brands/actions';

const ASK_PERMISSION = true;
const ONBOARDING_COMPLETE = 'ONBOARDING_COMPLETED';
const ACCOUNT_SETUP = 'ACCOUNT_SETUP';
const BRANDS_SETUP = 'BRANDS_SETUP';
const SIZES_SETUP = 'SIZES_SETUP';
const CHECKOUT_SETUP = 'CHECKOUT_SETUP';
const USERNAME_SETUP = 'USERNAME_SETUP';
const TRANSITION_DURATION = 200;

class LandingLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);
    this.bottomProgress = new Animated.Value(0);
    this.opacity = new Animated.Value(0);
    this.registerHAnimationRef = this.registerHAnimationRef.bind(this);
    this.registerBottomAnimationRef = this.registerBottomAnimationRef.bind(
      this,
    );
    this.startNavigationAnimation = this.startNavigationAnimation.bind(this);
    this.navigate = this.navigate.bind(this);
    this.animateLoaderViews = this.animateLoaderViews.bind(this);
    this.determineUserStatusAndRoute = this.determineUserStatusAndRoute.bind(
      this,
    );
    this.setUpUser = this.setUpUser.bind(this);
  }

  componentDidMount() {
    this.animateLoaderViews();
  }

  async componentDidUpdate(prevProps) {
    const { status } = this.props;
    const { status: prevStatus } = prevProps;
    if (prevStatus !== 'ready' && status === 'ready') {
      await this.determineUserStatusAndRoute();
    }
  }

  async setUpUser() {
    try {
      await Promise.all([
        configurePushNotification(
          ASK_PERMISSION,
          token => this.registerDevice(token),
          notification => this.watchAndManageNotifications(notification),
        ),
        this.refreshUser(),
      ]);
      return true;
    } catch (err) {
      await this.props.dispatch(reportError(err));
      return false;
    }
  }

  async navigate() {
    if (!this.props.authenticated) {
      NavigationActions.replace('onboardingDemo');
      return;
    }
    await this.props.dispatch(refreshBrands());

    switch (this.props.onboardingStatus) {
      case ONBOARDING_COMPLETE:
        NavigationActions.replace('tabbar');
        break;
      case ACCOUNT_SETUP:
        NavigationActions.signUpEmailScreen();
        break;
      case BRANDS_SETUP:
        NavigationActions.onBoardingBrandsScreen();
        break;
      case SIZES_SETUP:
        NavigationActions.onBoardingSizesScreen();
        break;
      case CHECKOUT_SETUP:
        NavigationActions.onBoardingPaymentAndAddress();
        break;
      case USERNAME_SETUP:
        NavigationActions.onBoardingUsername();
        break;
      default:
        break;
    }
  }

  startNavigationAnimation() {
    Animated.timing(this.opacity, {
      toValue: 1,
      duration: TRANSITION_DURATION,
      userNativeDriver: true,
    }).start(this.navigate);
  }

  async determineUserStatusAndRoute() {
    const { authenticated } = this.props;
    if (authenticated) {
      const success = await this.setUpUser();
      if (success) {
        this.startNavigationAnimation();
      } else {
        await this.determineUserStatusAndRoute();
      }
    } else {
      this.startNavigationAnimation();
    }
  }

  animateLoaderViews() {
    Animated.loop(
      Animated.timing(this.progress, {
        fromValue: 0,
        toValue: 1,
        duration: 3000,
        userNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(this.bottomProgress, {
        fromValue: 0,
        toValue: 1,
        duration: 1500,
        userNativeDriver: true,
      }),
    ).start();
  }

  /* DATA PRELOADING */
  async refreshUser() {
    const { uuid, dispatch } = this.props;
    await dispatch(fetchUserData(uuid));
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

  registerBottomAnimationRef(ref) {
    this.bottomAnimation = ref;
  }

  registerHAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.container}>
        <Video
          repeat
          source={backgroundDotAnimation}
          resizeMode="cover"
          muted
          style={styles.video}
        />
        <Animated.View
          style={[
            styles.video,
            { backgroundColor: 'white', opacity: this.opacity },
          ]}
        />
        <View style={styles.parentContainer}>
          <View style={styles.animation}>
            <Animation
              progress={this.progress}
              source={lottieLoader}
              loop
              ref={this.registerHAnimationRef}
              style={{}}
            />
          </View>
          <View style={styles.bottomAnimation}>
            <Animation
              progress={this.bottomProgress}
              ref={this.registerBottomAnimationRef}
              style={styles.bottomAnimation}
              source={bottomLoader}
            />
          </View>
        </View>
      </View>
    );
  }
}

LandingLoader.propTypes = {
  status: PropTypes.string.isRequired,
  authenticated: PropTypes.bool.isRequired,
  onboardingStatus: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  status: state.core.status,
  authenticated: state.core.authenticated,
  onboardingStatus: state.user.data.onboardingStatus,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(LandingLoader);
