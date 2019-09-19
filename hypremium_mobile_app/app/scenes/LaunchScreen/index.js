import React, { PureComponent } from 'react';
import { Text, View, Image, TouchableOpacity, StatusBar } from 'react-native';
import * as Animatable from 'react-native-animatable';
import Intercom from 'react-native-intercom';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import Video from 'react-native-video';
import BigButtonWhiteShadow from './BigButtonWhiteShadow';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import launchScreenLogo from '../../assets/Videos/launchScreenLogo.mp4';
import launchScreenLoop from '../../assets/Videos/launchScreenLoop.mp4';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import { Images, Colors } from '../../themes';
import styles from './styles';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';

const BUTTON_DELAY = 2700;
const CALLBACK_FOR_NAVIGATION = 500;

class LaunchScreen extends PureComponent {
  static playVideos() {
    setTimeout(() => {
      trackScreenView('LaunchScreen');
    }, CALLBACK_FOR_NAVIGATION);
  }

  constructor(props) {
    super(props);
    this.state = {
      playLogoClip: true,
      disabled: true,
    };

    this.switchToLoopVideo = this.switchToLoopVideo.bind(this);
    this.navigateToBrowse = this.navigateToBrowse.bind(this);
    this.navigateToLogin = this.navigateToLogin.bind(this);
    this.navigateToSignup = this.navigateToSignup.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    this.logoutIntercomUser();
    LaunchScreen.playVideos();
    setTimeout(() => {
      if (!this.mainView) return;
      this.mainView.fadeInUp();
    }, BUTTON_DELAY);
  }

  // eslint-disable-next-line class-methods-use-this
  componentDidAppear() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
  }

  async logoutIntercomUser() {
    try {
      await Intercom.logout();
    } catch (err) {
      reportError(err);
    }
    this.setState({ disabled: false });
  }

  navigateToBrowse() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.StoreScreen,
      },
    });
  }

  switchToLoopVideo() {
    this.setState({ playLogoClip: false });
  }

  navigateToLogin() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.LoginScreen,
      },
    });
  }

  navigateToSignup() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SignUpScreen,
      },
    });
  }

  render() {
    const { playLogoClip } = this.state;
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <View style={styles.videoContainer}>
          <Video
            source={launchScreenLogo}
            style={[styles.video, { zIndex: -1 }]}
            resizeMode="cover"
            onEnd={this.switchToLoopVideo}
            playWhenInactive
            muted
          />
          <Video
            source={launchScreenLoop}
            style={[styles.video, playLogoClip ? { zIndex: -2 } : {}]}
            resizeMode="cover"
            playWhenInactive
            repeat
            muted
          />
        </View>
        <Animatable.View
          ref={ref => {
            this.mainView = ref;
          }}
          style={styles.animatedContainer}
        >
          <View style={styles.divider} />
          <View style={styles.buttonAndBrowseContainer}>
            <View style={styles.buttonsContainer}>
              <BigButtonWhiteShadow
                text="Log In"
                onPress={this.navigateToLogin}
                disabled={this.state.disabled}
              />
              <BigButtonWhiteShadow
                text="Sign Up"
                onPress={this.navigateToSignup}
                disabled={this.state.disabled}
              />
            </View>
            <TouchableOpacity
              style={styles.browseContainer}
              onPress={this.navigateToBrowse}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <View style={styles.browseView}>
                <Text style={styles.browseText}>Browse</Text>
                <Image
                  resizeMode="contain"
                  style={styles.browseRightIcon}
                  source={Images.rightArrowIcon}
                />
              </View>
            </TouchableOpacity>
          </View>
        </Animatable.View>
      </View>
    );
  }
}

LaunchScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default LaunchScreen;
