import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import Video from 'react-native-video';
import * as Animatable from 'react-native-animatable';
import onboardingScreenVideo from '../../assets/Videos/onboardingBackground.mp4';
import OnboardingDemoHeader from './OnboardingDemoHeader';
import OnboardingTextScroll from './OnboardingTextScroll';
import OnboardingDemoDots from '../../components/Lottie/OnboardingDemo/OnboardingDemoDots';
import OnboardingDemoIcons from '../../components/Lottie/OnboardingDemo/OnboardingDemoIcons';
import { Scaled } from '../../themes';
import styles from './styles';

const SCREEN_WIDTH = Scaled.screen.width;

class OnboardingDemo extends PureComponent {
  constructor(props) {
    super(props);
    this.scrollX = new Animated.Value(0);
    this.registerContainerRef = this.registerContainerRef.bind(this);
  }

  componentDidMount() {
    if (!this.container) return;
    this.container.fadeIn();
  }

  registerContainerRef(ref) {
    this.container = ref;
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

        <OnboardingDemoHeader onPress={NavigationActions.launchScreen} />
        <OnboardingDemoIcons progress={iconProgress} />

        <OnboardingTextScroll
          onScroll={Animated.event([
            { nativeEvent: { contentOffset: { x: this.scrollX } } },
          ])}
        />

        <OnboardingDemoDots progress={bottomDotsProgress} />
      </Animatable.View>
    );
  }
}

export default OnboardingDemo;
