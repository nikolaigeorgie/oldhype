import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import CreditCard from '../../../assets/Lottie/CreditCard.json';
import styles from './styles';

class CreditCardAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);
    this.animate = this.animate.bind(this);
    this.registerAnimationRef = this.registerAnimationRef.bind(this);
  }

  componentDidMount() {
    this.animate();
  }

  animate() {
    setTimeout(() => {
      Animated.timing(this.progress, {
        fromValue: 0,
        toValue: 1,
        duration: 1000,
      }).start();
    }, this.props.delay);
  }

  registerAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.parentContainer}>
        <Animation
          progress={this.progress}
          ref={this.registerAnimationRef}
          source={CreditCard}
        />
      </View>
    );
  }
}

CreditCardAnimation.propTypes = {
  delay: PropTypes.number,
};

CreditCardAnimation.defaultProps = {
  delay: 0,
};

export default CreditCardAnimation;
