import React, { PureComponent } from 'react';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import RedX from '../../../assets/Lottie/RedXAnimation.json';
import styles from './styles';

class RedXAnimation extends PureComponent {
  constructor(props) {
    super(props);

    this.progress = new Animated.Value(0);
    this.registerRedXAnimationRef = this.registerRedXAnimationRef.bind(this);
    this.animate = this.animate.bind(this);
  }

  componentDidMount() {
    this.animate();
  }

  animate() {
    Animated.timing(this.progress, {
      fromValue: 0,
      toValue: 1,
      duration: 3000,
    }).start();
  }

  registerRedXAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.parentContainer}>
        <Animation
          progress={this.progress}
          ref={this.registerRedXAnimationRef}
          source={RedX}
        />
      </View>
    );
  }
}

export default RedXAnimation;
