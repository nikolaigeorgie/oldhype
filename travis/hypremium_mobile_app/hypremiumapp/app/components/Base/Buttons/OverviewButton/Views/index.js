import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class OverviewButtonView extends PureComponent {
  render() {
    const { opacity, top, height, onClick, text } = this.props;

    return (
      <Animated.View style={[styles.buttonContainer, { opacity, top }]}>
        <TouchableOpacity onPress={onClick}>
          <View style={[styles.button, { height }]}>
            <Text style={styles.text}>{text}</Text>
          </View>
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
};

export default OverviewButtonView;
