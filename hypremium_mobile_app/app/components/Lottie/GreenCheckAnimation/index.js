import React, { PureComponent } from 'react';
import { Animated, View, InteractionManager } from 'react-native';
import Animation from 'lottie-react-native';
import GreenCheck from '../../../assets/Lottie/GreenCheckAnimation.json';
import styles from './styles';

class GreenCheckAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);
    this.animate = this.animate.bind(this);
    this.registerClockCheckRef = this.registerClockCheckRef.bind(this);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.animate();
    });
  }

  animate() {
    Animated.timing(this.progress, {
      fromValue: 0,
      toValue: 1,
      duration: 3000,
    }).start();
  }

  registerClockCheckRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.parentContainer} {...this.props}>
        <Animation
          progress={this.progress}
          ref={this.registerClockCheckRef}
          source={GreenCheck}
          style={{}}
        />
      </View>
    );
  }
}

export default GreenCheckAnimation;
