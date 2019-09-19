import React, { PureComponent } from 'react';
import {
  Animated,
  PushNotificationIOS,
  View,
  AsyncStorage,
} from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import CodePush from 'react-native-code-push';
import Animation from 'lottie-react-native';
import Video from 'react-native-video';
import { connect } from 'react-redux';
import lottieLoader from '../../../assets/Lottie/lottie-landing-loading.json';
import bottomLoader from '../../../assets/Lottie/bottom-loader-squares.json';
import { configurePushNotification } from '../../../config/PushNotifications';
import backgroundDotAnimation from '../../../assets/Videos/backgroundDotAnimation.mp4';
import {
  submitDeviceToken,
  getDeviceTokens,
} from '../../../redux/User/Data/actions';
import { fetchUserData } from '../../../redux/store/bulk-loaders';
import { startTabBar } from '../../../navigation/NavigationRouter/RouteActions/TabBar';
import { Routes } from '../../../navigation/NavigationRouter/RouteActions';
import styles from './styles';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import { Colors } from '../../../themes';
import { fetchUserNotifications } from '../../../redux/Notifications/actions';
import { refreshTokensIfNecessary } from '../../../redux/User/SellerProfiles/actions';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';
import { updateIntercomUser } from '../../../lib/utils/supportUtils';
import { setupFilterStates } from '../../../lib/utils/FilterUtils';

const ASK_PERMISSION = true;
const ONBOARDING_COMPLETE = 'ONBOARDING_COMPLETED';
const ACCOUNT_SETUP = 'ACCOUNT_SETUP';
const BRANDS_SETUP = 'BRANDS_SETUP';
const SIZES_SETUP = 'SIZES_SETUP';
const CHECKOUT_SETUP = 'CHECKOUT_SETUP';
const USERNAME_SETUP = 'USERNAME_SETUP';
const TRANSITION_DURATION = 200;

const transitionToComponent = (name, isOnboarding = false) => {
  Navigation.setDefaultOptions({
    topBar: {
      visible: false,
    },
    layout: {
      backgroundColor: isOnboarding ? Colors.charcoal : Colors.white,
    },
  });

  Navigation.setRoot({
    root: {
      stack: {
        id: name,
        children: [
          {
            component: {
              name,
            },
          },
        ],
      },
    },
  });
};

class LandingLoader extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      otaUpdateCompleted: false,
    };

    this.progress = new Animated.Value(0);
    this.bottomProgress = new Animated.Value(0);
    this.fadeAnimation = new Animated.Value(0);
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
    this.codePushStatusDidChange = this.codePushStatusDidChange.bind(this);
    this.setUpUser = this.setUpUser.bind(this);
    this.sync = this.sync.bind(this);
    this.isBackgroundNotification = false;
    this.count = this.props.count;
  }

  componentDidMount() {
    this.animateLoaderViews();
    // TODO: determine where to handle syncing
    this.sync();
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
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
      return false;
    }
  }

  sync() {
    CodePush.sync(
      {
        updateDialog: true,
        installMode: CodePush.InstallMode.ON_NEXT_RESTART,
        checkFrequency: CodePush.CheckFrequency.ON_APP_START,
      },
      this.codePushStatusDidChange,
      {},
    );
  }

  codePushStatusDidChange(syncStatus) {
    switch (syncStatus) {
      case CodePush.SyncStatus.UP_TO_DATE:
        this.setState({ otaUpdateCompleted: true });
        break;
      case CodePush.SyncStatus.UPDATE_IGNORED:
        this.setState({ otaUpdateCompleted: true });
        break;
      case CodePush.SyncStatus.UPDATE_INSTALLED:
        this.setState({ otaUpdateCompleted: true });
        break;
      case CodePush.SyncStatus.UNKNOWN_ERROR:
        this.setState({ otaUpdateCompleted: true });
        break;
      default:
        break;
    }
  }

  async navigate() {
    if (!this.props.authenticated) {
      transitionToComponent(Routes.OnboardingDemo);
      return;
    }

    switch (this.props.onboardingStatus) {
      case ONBOARDING_COMPLETE:
        updateIntercomUser(this.props.user);
        startTabBar(this.count, this.isBackgroundNotification);
        break;
      case ACCOUNT_SETUP:
        transitionToComponent(Routes.LaunchScreen, true);
        break;
      case BRANDS_SETUP:
        transitionToComponent(Routes.OnBoardingBrands);
        break;
      case SIZES_SETUP:
        transitionToComponent(Routes.OnBoardingSizes);
        break;
      case CHECKOUT_SETUP:
        transitionToComponent(Routes.OnBoardingPaymentAndAddress);
        break;
      case USERNAME_SETUP:
        transitionToComponent(Routes.OnBoardingUsername);
        break;
      default:
        break;
    }
  }

  startNavigationAnimation() {
    Animated.timing(this.fadeAnimation, {
      toValue: 1,
      duration: TRANSITION_DURATION,
      userNativeDriver: true,
    }).start(this.navigate);
  }

  async determineUserStatusAndRoute() {
    const { authenticated } = this.props;
    if (authenticated) {
      const success = await this.setUpUser();
      // TODO: confirm that navigation is to be performed if OTA is not done
      if (success && this.state.otaUpdateCompleted) {
        // TODO: Move setupFilterStates to filter manager when
        // filter modal is a show overlay
        setupFilterStates(
          this.props.dispatch,
          this.props.brands,
          this.props.clothingSizes,
          this.props.pantSizes,
          this.props.shoeSizes,
          this.props.subcategories,
        );
        this.startNavigationAnimation();
      } else {
        this.sync();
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
    this.count = this.props.count;
    if (notification.userInteraction) {
      this.isBackgroundNotification = true;
      // Switch tabbar if interacted in background while session is running
      Navigation.mergeOptions('BottomTabsId', {
        bottomTabs: {
          currentTabIndex: 3,
        },
      });
    }

    if (notification.message.includes('seller')) {
      this.props.dispatch(refreshTokensIfNecessary());
    }

    try {
      await dispatch(fetchUserNotifications({ uid: uuid }));
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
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
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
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
        <Animated.View
          style={[
            styles.video,
            {
              backgroundColor: this.fadeAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: ['rgba(0, 0, 0, 0)', Colors.white],
              }),
            },
          ]}
          useNativeDriver
        />
        <View style={styles.parentContainer}>
          <Video
            repeat
            source={backgroundDotAnimation}
            resizeMode="cover"
            muted
            style={styles.video}
          />
          <View style={styles.animation}>
            <Animation
              progress={this.progress}
              source={lottieLoader}
              loop
              style={{}}
              ref={this.registerHAnimationRef}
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
  count: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired,
  authenticated: PropTypes.bool.isRequired,
  onboardingStatus: PropTypes.string.isRequired,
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
  brands: PropTypes.arrayOf(PropTypes.object).isRequired,
  clothingSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  pantSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  shoeSizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  subcategories: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const mapStateToProps = state => ({
  count: state.user.data.notifications.unviewed,
  status: state.core.status,
  authenticated: state.core.authenticated,
  onboardingStatus: state.user.data.onboardingStatus,
  uuid: state.user.data.uuid,
  sellerId: state.user.sellerProfile.id,
  user: state.user,
  brands: state.inventory.brands.data.results,
  shoeSizes: state.static.snippets.sizes.Sneakers,
  clothingSizes: state.static.snippets.sizes['T-Shirts'],
  pantSizes: state.static.snippets.sizes.Pants,
  subcategories: state.inventory.subcategories.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(LandingLoader);
