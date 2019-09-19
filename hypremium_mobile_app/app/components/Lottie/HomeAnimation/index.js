import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import Home from '../../../assets/Lottie/Home.json';
import DarkHome from '../../../assets/Lottie/lottie-house-white.json';
import styles from './styles';

class HomeAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);
    this.animate = this.animate.bind(this);
    this.registerHomeAnimationRef = this.registerHomeAnimationRef.bind(this);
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

  registerHomeAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={[styles.parentContainer, { width: this.props.width }]}>
        <Animation
          progress={this.progress}
          ref={this.registerHomeAnimationRef}
          source={this.props.isDark ? DarkHome : Home}
          loop
          style={{}}
        />
      </View>
    );
  }
}

HomeAnimation.propTypes = {
  width: PropTypes.number,
  isDark: PropTypes.bool,
};

HomeAnimation.defaultProps = {
  width: 350,
  isDark: false,
};

export default HomeAnimation;
