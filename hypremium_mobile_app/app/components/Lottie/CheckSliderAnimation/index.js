import React, { PureComponent } from 'react';
import { Animated, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import LottieAnimation from '../../../assets/Lottie/lottie-check-slider.json';
import styles from './styles';

class CheckSliderAnimation extends PureComponent {
  constructor(props) {
    super(props);
    const animationValue = props.isSelected ? 0.9 : 0.3;
    this.state = {
      isFavorite: props.isSelected,
      midAnimation: false,
    };

    this.progress = new Animated.Value(animationValue);
    this.animate = this.animate.bind(this);
  }

  animate() {
    this.setState({ midAnimation: true });

    if (this.state.isFavorite) {
      this.setState({ isFavorite: false });
      Animated.timing(this.progress, {
        fromValue: 0.9,
        toValue: 1.0,
        duration: 1500,
      }).start(() => {
        this.progress.setValue(0.3);
        this.setState({ midAnimation: false });
      });
    } else {
      this.setState({ isFavorite: true });
      Animated.timing(this.progress, {
        fromValue: 0.3,
        toValue: 0.9,
        duration: 1500,
      }).start(() => {
        this.progress.setValue(0.9);
        this.setState({ midAnimation: false });
      });
    }
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.animate}
        underlayColor="transparent"
        disabled={this.state.midAnimation}
        style={styles.container}
        resizeMode="stretch"
      >
        <Animation
          style={styles.animation}
          source={LottieAnimation}
          progress={this.progress}
          resizeMode="stretch"
        />
      </TouchableOpacity>
    );
  }
}

CheckSliderAnimation.propTypes = {
  isSelected: PropTypes.bool.isRequired,
};

export default CheckSliderAnimation;
