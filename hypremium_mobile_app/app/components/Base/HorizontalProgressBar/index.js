import React, { Component } from 'react';
import { Animated, View, Easing, InteractionManager } from 'react-native';
import PropTypes from 'prop-types';
import { Colors } from '../../../themes';
import styles from './styles';

const TRANSITION_DURATION = 700;

class HorizontalProgressBar extends Component {
  constructor(props) {
    super(props);

    this.progressPercentAnimation = new Animated.Value(0);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      Animated.timing(this.progressPercentAnimation, {
        toValue: this.props.progressPercent,
        duration: TRANSITION_DURATION,
        easing: Easing.in,
        userNativeDriver: true,
      }).start();
    });
  }

  render() {
    return (
      <View style={[styles.mainContainer, { height: this.props.height }]}>
        <Animated.View
          style={[
            styles.progressBar,
            {
              backgroundColor: this.props.progressColor,
              width: this.progressPercentAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>
    );
  }
}

HorizontalProgressBar.propTypes = {
  progressColor: PropTypes.string,
  progressPercent: PropTypes.number.isRequired,
  height: PropTypes.string,
};

HorizontalProgressBar.defaultProps = {
  progressColor: Colors.green,
  height: '100%',
};

export default HorizontalProgressBar;
