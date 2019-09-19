import React, { PureComponent } from 'react';
import { Text, View, Image, TouchableOpacity, StatusBar } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Actions as NavigationActions } from 'react-native-router-flux';
import Video from 'react-native-video';
import BigButtonWhiteShadow from './BigButtonWhiteShadow';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import { Images } from '../../themes';
import styles from './styles';

import launchScreenLogo from '../../assets/Videos/launchScreenLogo.mp4';
import launchScreenLoop from '../../assets/Videos/launchScreenLoop.mp4';

const BUTTON_DELAY = 2700;
const CALLBACK_FOR_NAVIGATION = 500;
const navigateToBrowse = () => {
  NavigationActions.tabbar({ browse: true });
};

class LaunchScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      playLogoClip: true,
    };

    this.switchToLoopVideo = this.switchToLoopVideo.bind(this);
  }

  componentDidMount() {
    this.playVideos();
    setTimeout(() => {
      if (!this.mainView) return;
      this.mainView.fadeInUp();
    }, BUTTON_DELAY);
  }

  playVideos() {
    setTimeout(() => {
      trackScreenView('LaunchScreen');
    }, CALLBACK_FOR_NAVIGATION);
  }

  switchToLoopVideo() {
    this.setState({ playLogoClip: false });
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
                onPress={NavigationActions.loginScreen}
              />
              <BigButtonWhiteShadow
                text="Sign Up"
                onPress={NavigationActions.signUpScreen}
              />
            </View>
            <TouchableOpacity
              style={styles.browseContainer}
              onPress={navigateToBrowse}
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

export default LaunchScreen;
