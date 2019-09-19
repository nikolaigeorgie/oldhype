import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import Clock from '../../../assets/Lottie/Clock.json';
import styles from './styles';

class ClockAnimation extends PureComponent {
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
          source={Clock}
          loop
          style={{}}
        />
      </View>
    );
  }
}

ClockAnimation.propTypes = {
  width: PropTypes.number,
};

ClockAnimation.defaultProps = {
  width: 190,
};

export default ClockAnimation;
