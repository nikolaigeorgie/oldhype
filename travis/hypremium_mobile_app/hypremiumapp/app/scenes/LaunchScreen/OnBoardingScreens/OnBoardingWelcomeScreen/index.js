import React, { PureComponent } from 'react';
import { AsyncStorage, PushNotificationIOS, View } from 'react-native';
import PropTypes from 'prop-types';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { Actions as NavigationActions } from 'react-native-router-flux';
import Confetti from 'react-native-confetti';
import { connect } from 'react-redux';
import styles from './styles';
import ConfirmationScreen from '../../../../components/Base/ConfirmationScreen';
import { configurePushNotification } from '../../../../config/PushNotifications';
import {
  getNotifications,
  getDeviceTokens,
  submitDeviceToken,
} from '../../../../redux/User/Data/actions';
import { reportError } from '../../../../redux/Errors/actions';
import { fetchUserData } from '../../../../redux/store/bulk-loaders';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import { refreshUser } from '../../../../lib/UserApi';
import { refreshUserInfo } from '../../../../lib/AmplifyUtils';

const ASK_PERMISSION = true;
const CALLBACK_FOR_NAVIGATION = 500;

class OnBoardingWelcomeScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };
    this.goToStore = this.goToStore.bind(this);
    this.registerConfettiOneRef = this.registerConfettiOneRef.bind(this);
    this.registerConfettiTwoRef = this.registerConfettiTwoRef.bind(this);
    this.registerConfettiThreeRef = this.registerConfettiThreeRef.bind(this);
    this.registerConfettiFourRef = this.registerConfettiFourRef.bind(this);
    this.presentConfetti = this.presentConfetti.bind(this);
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
      await this.props.dispatch(reportError(err));
    }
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
      await dispatch(reportError(err.message));
    }
  }

  async goToStore() {
    if (this.state.loading) return;
    ReactNativeHapticFeedback.trigger('impactLight', true);
    await this.setState({ loading: true });
    const { dispatch } = this.props;
    try {
      await Promise.all([
        this.requestPushNotifications(),
        dispatch(refreshUserInfo()),
      ]);
      NavigationActions.tabbar();
    } catch (err) {
      await this.props.dispatch(reportError(err));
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
      <View style={styles.container}>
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
      </View>
    );
  }
}

OnBoardingWelcomeScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({ uuid: state.user.data.uuid });

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OnBoardingWelcomeScreen);
