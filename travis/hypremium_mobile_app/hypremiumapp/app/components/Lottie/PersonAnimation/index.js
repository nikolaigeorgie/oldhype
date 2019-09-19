import React, { PureComponent } from 'react';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import Person from '../../../assets/Lottie/Person.json';
import styles from './styles';

class PersonAnimation extends PureComponent {
  constructor(props) {
    super(props);

    this.progress = new Animated.Value(0);
    this.animate = this.animate.bind(this);
    this.registerPersonAnimationRef = this.registerPersonAnimationRef.bind(
      this,
    );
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

  registerPersonAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.parentContainer}>
        <Animation
          progress={this.progress}
          ref={this.registerPersonAnimationRef}
          source={Person}
          loop
        />
      </View>
    );
  }
}

export default PersonAnimation;
