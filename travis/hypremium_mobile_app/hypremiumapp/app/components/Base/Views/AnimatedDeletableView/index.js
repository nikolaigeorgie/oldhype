import React, { Component } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';

/**
 *
 * This component animates and removes an item horizontally, therefore a horizontal with is required.
 * It requires a stylesheet with a mainContainer object, with a width property.
 *
 */

class AnimatedDeletableView extends Component {
  render() {
    const { children, animatedValue, styles } = this.props;

    return (
      <Animated.View
        style={[
          styles,
          {
            opacity: animatedValue,
            width: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, styles.width],
            }),
            marginHorizontal: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, styles.marginHorizontal],
            }),
          },
        ]}
      >
        {children}
      </Animated.View>
    );
  }
}

AnimatedDeletableView.propTypes = {
  children: PropTypes.node.isRequired,
  styles: PropTypes.shape({
    width: PropTypes.number.isRequired,
    marginHorizontal: PropTypes.number.isRequired,
  }).isRequired,
  animatedValue: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

export default AnimatedDeletableView;
