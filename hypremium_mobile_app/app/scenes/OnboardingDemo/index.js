import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import Video from 'react-native-video';
import * as Animatable from 'react-native-animatable';
import { Navigation } from 'react-native-navigation';
import onboardingScreenVideo from '../../assets/Videos/onboardingBackground.mp4';
import OnboardingDemoHeader from './OnboardingDemoHeader';
import OnboardingTextScroll from './OnboardingTextScroll';
import OnboardingDemoDots from '../../components/Lottie/OnboardingDemo/OnboardingDemoDots';
import OnboardingDemoIcons from '../../components/Lottie/OnboardingDemo/OnboardingDemoIcons';
import { Scaled } from '../../themes';
import { Routes } from '../../navigation/NavigationRouter/RouteActions';
import styles from './styles';
import Colors from '../../themes/Colors';

const SCREEN_WIDTH = Scaled.screen.width;

class OnboardingDemo extends PureComponent {
  constructor(props) {
    super(props);
    this.scrollX = new Animated.Value(0);
    this.registerContainerRef = this.registerContainerRef.bind(this);
    this.navigateToLaunchScreen = this.navigateToLaunchScreen.bind(this);
  }

  componentDidMount() {
    if (!this.container) return;
    this.container.fadeIn();
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.charcoal,
      },
    });
  }

  registerContainerRef(ref) {
    this.container = ref;
  }

  navigateToLaunchScreen() {
    Navigation.setStackRoot(this.props.componentId, {
      component: {
        name: Routes.LaunchScreen,
      },
      options: {
        animations: {
          setStackRoot: {
            enable: true,
          },
        },
      },
    });
  }

  render() {
    const iconProgress = this.scrollX.interpolate({
      inputRange: [0, SCREEN_WIDTH, SCREEN_WIDTH * 2, SCREEN_WIDTH * 3],
      outputRange: [0, 0.4, 0.7, 1],
      extrapolate: 'clamp',
    });

    const bottomDotsProgress = this.scrollX.interpolate({
      inputRange: [0, SCREEN_WIDTH, SCREEN_WIDTH * 2, SCREEN_WIDTH * 3],
      outputRange: [0, 0.5, 0.8, 1.1],
      extrapolate: 'clamp',
    });

    return (
      <Animatable.View ref={this.registerContainerRef} style={styles.container}>
        <Video
          repeat
          source={onboardingScreenVideo}
          resizeMode="cover"
          muted
          style={styles.video}
        />
        <OnboardingDemoHeader onPress={this.navigateToLaunchScreen} />
        <OnboardingDemoIcons progress={iconProgress} />
        <OnboardingTextScroll
          onScroll={Animated.event([
            { nativeEvent: { contentOffset: { x: this.scrollX } } },
          ])}
          navigate={this.navigateToLaunchScreen}
        />
        <OnboardingDemoDots progress={bottomDotsProgress} />
      </Animatable.View>
    );
  }
}

OnboardingDemo.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default OnboardingDemo;
