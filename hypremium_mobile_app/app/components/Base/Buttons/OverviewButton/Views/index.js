import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

class OverviewButtonView extends PureComponent {
  renderText() {
    if (this.props.isLoading) {
      return <SpinningCircleLoader isDark />;
    }
    return <Text style={styles.text}>{this.props.text}</Text>;
  }

  render() {
    const { opacity, top, height, onClick } = this.props;
    return (
      <Animated.View style={[styles.buttonContainer, { opacity, top }]}>
        <TouchableOpacity onPress={onClick}>
          <View style={[styles.button, { height }]}>{this.renderText()}</View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

OverviewButtonView.propTypes = {
  onClick: PropTypes.func.isRequired,
  height: PropTypes.number.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  top: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  text: PropTypes.string.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default OverviewButtonView;
