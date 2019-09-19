import React, { PureComponent } from 'react';
import { AsyncStorage, PushNotificationIOS, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Confetti from 'react-native-confetti';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import styles from './styles';
import ConfirmationScreen from '../../../../components/Base/ConfirmationScreen';
import { configurePushNotification } from '../../../../config/PushNotifications';
import {
  getDeviceTokens,
  submitDeviceToken,
} from '../../../../redux/User/Data/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { fetchUserData } from '../../../../redux/store/bulk-loaders';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import { refreshUserInfo } from '../../../../lib/AmplifyUtils';
import { startTabBar } from '../../../../navigation/NavigationRouter/RouteActions/TabBar';
import { refreshTokensIfNecessary } from '../../../../redux/User/SellerProfiles/actions';
import { fetchUserNotifications } from '../../../../redux/Notifications/actions';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { registerIntercomUser } from '../../../../lib/utils/supportUtils';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';

const ASK_PERMISSION = true;
const CALLBACK_FOR_NAVIGATION = 500;

class OnBoardingWelcomeScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      opacity: new Animated.Value(1),
    };
    registerIntercomUser(props.user);
    this.goToStore = this.goToStore.bind(this);
    this.registerConfettiOneRef = this.registerConfettiOneRef.bind(this);
    this.registerConfettiTwoRef = this.registerConfettiTwoRef.bind(this);
    this.registerConfettiThreeRef = this.registerConfettiThreeRef.bind(this);
    this.registerConfettiFourRef = this.registerConfettiFourRef.bind(this);
    this.presentConfetti = this.presentConfetti.bind(this);
    this.count = this.props.count;
    this.isBackgroundNotification = false;
  }

  componentDidMount() {
    setTimeout(this.presentConfetti, CALLBACK_FOR_NAVIGATION);
  }

  componentWillUnmount() {
    if (this.confettiView) {
      this.confettiView.stopConfetti();
    }
    if (this.confettiViewTwo) {
      this.confettiViewTwo.stopConfetti();
    }
    if (this.confettiViewThree) {
      this.confettiViewThree.stopConfetti();
    }
    if (this.confettiViewFour) {
      this.confettiViewFour.stopConfetti();
    }
  }

  presentConfetti() {
    trackScreenView('onBoardingWelcomeScreen');
    if (this.confettiView) {
      this.confettiView.startConfetti();
    }
    if (this.confettiViewTwo) {
      this.confettiViewTwo.startConfetti();
    }
    if (this.confettiViewThree) {
      this.confettiViewThree.startConfetti();
    }
    if (this.confettiViewFour) {
      this.confettiViewFour.startConfetti();
    }
  }

  async requestPushNotifications() {
    try {
      await Promise.all([
        configurePushNotification(
          ASK_PERMISSION,
          token => this.registerDevice(token),
          notification => this.watchAndManageNotifications(notification),
        ),
        this.fetchUserData(),
      ]);
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }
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
      reportError(err);
    }
  }

  async fetchUserData() {
    const { uuid, dispatch } = this.props;
    await dispatch(fetchUserData(uuid));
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

  async goToStore() {
    if (this.state.loading) return;
    triggerHapticFeedback();
    await this.setState({ loading: true });
    const { dispatch } = this.props;
    try {
      await Promise.all([
        this.requestPushNotifications(),
        dispatch(refreshUserInfo()),
      ]);
      Animated.timing(this.state.opacity, {
        toValue: 0,
        useNativeDriver: true,
      }).start(() => startTabBar(this.count, this.isBackgroundNotification));
    } catch (err) {
      reportError(err);
      this.setState({ loading: false });
    }
  }

  registerConfettiOneRef(node) {
    this.confettiView = node;
  }

  registerConfettiTwoRef(node) {
    this.confettiViewTwo = node;
  }

  registerConfettiThreeRef(node) {
    this.confettiViewThree = node;
  }

  registerConfettiFourRef(node) {
    this.confettiViewFour = node;
  }

  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.state.opacity }]}
      >
        <ConfirmationScreen
          success
          headerText="Congratulations."
          textBlurb="You're all set."
          buttonText="START"
          onPress={this.goToStore}
          loading={this.state.loading}
        />
        <Confetti
          confettiCount={100}
          duration={2000}
          ref={this.registerConfettiOneRef}
        />
        <Confetti
          confettiCount={100}
          duration={2100}
          ref={this.registerConfettiTwoRef}
          timeout={100}
        />
        <Confetti
          confettiCount={100}
          duration={2200}
          ref={this.registerConfettiThreeRef}
          timeout={200}
        />
        <Confetti
          confettiCount={100}
          duration={2300}
          ref={this.registerConfettiFourRef}
          timeout={300}
        />
      </Animated.View>
    );
  }
}

OnBoardingWelcomeScreen.propTypes = {
  count: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  sellerId: PropTypes.number.isRequired,
  user: PropTypes.shape({
    data: PropTypes.shape({
      uuid: PropTypes.string,
      username: PropTypes.string,
      fullName: PropTypes.string,
      email: PropTypes.string,
    }),
  }).isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  user: state.user,
  count: state.notifications.unviewed,
  sellerId: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OnBoardingWelcomeScreen);
