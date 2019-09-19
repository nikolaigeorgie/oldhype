import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import WhiteButton from '../../WhiteButton';

class AnimatedButtonView extends PureComponent {
  render() {
    const { opacity, onPress, disabled } = this.props;
    const RIGHT_OFFSET = -300;
    return (
      <Animated.View
        style={{
          right: opacity.interpolate({
            inputRange: [0, 1],
            outputRange: [RIGHT_OFFSET, 0],
          }),
        }}
      >
        <WhiteButton text="NEXT" onPress={onPress} disabled={disabled} />
      </Animated.View>
    );
  }
}

AnimatedButtonView.propTypes = {
  onPress: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  disabled: PropTypes.bool.isRequired,
};

export default AnimatedButtonView;
