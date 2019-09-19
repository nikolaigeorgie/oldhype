import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import SellerRegistrationFourth from '../../../assets/Lottie/SellerRegistration4.json';
import styles from './styles';

class SellerInReviewAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);

    this.animate = this.animate.bind(this);
    this.registerClockCheckRef = this.registerClockCheckRef.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (!prevProps.haveVisited && this.props.haveVisited) {
      this.animate();
    }
  }

  animate() {
    Animated.loop(
      Animated.timing(this.progress, {
        fromValue: 0,
        toValue: 1,
        duration: 5000,
        useNativeDriver: true,
      }),
    ).start();
  }

  registerClockCheckRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={styles.parentContainer}>
        <Animation
          progress={this.progress}
          ref={this.registerClockCheckRef}
          source={SellerRegistrationFourth}
          style={styles.animation}
        />
      </View>
    );
  }
}

SellerInReviewAnimation.propTypes = {
  haveVisited: PropTypes.bool.isRequired,
};

export default SellerInReviewAnimation;
