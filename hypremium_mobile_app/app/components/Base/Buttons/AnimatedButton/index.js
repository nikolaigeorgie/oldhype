import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import AnimatedButtonView from './Views';

class AnimatedButton extends PureComponent {
  constructor(props) {
    super(props);
    this.opacity = new Animated.Value(0);
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.inView !== this.props.inView) {
      this.toggleButtonVisibility();
    }
  }

  toggleButtonVisibility() {
    const { inView, delay } = this.props;
    const END_STATE = inView ? 0 : 1;
    const DELAY = inView ? 0 : delay;
    const duration = 300;

    Animated.timing(this.opacity, {
      toValue: END_STATE,
      duration,
      delay: DELAY,
    }).start();
  }

  render() {
    return (
      <AnimatedButtonView
        onPress={this.props.onPress}
        opacity={this.opacity}
        disabled={this.props.disabled}
      />
    );
  }
}

AnimatedButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  inView: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  delay: PropTypes.number,
};

AnimatedButton.defaultProps = {
  delay: 250,
};

export default AnimatedButton;
