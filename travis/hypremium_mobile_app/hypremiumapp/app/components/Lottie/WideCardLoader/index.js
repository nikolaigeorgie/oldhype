import React, { PureComponent } from 'react';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../assets/Lottie/wideCardLoader.json';
import styles from './styles';

class WideCardLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.registerAnimationRef = this.registerAnimationRef.bind(this);
  }

  componentDidMount() {
    this.animation.play();
  }

  registerAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.cardTouchableContainer}>
        <View style={styles.containerView}>
          <Animation
            ref={this.registerAnimationRef}
            style={styles.animation}
            source={lottieLoader}
            loop
          />
        </View>
      </View>
    );
  }
}

export default WideCardLoader;
