import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Animated, Text } from 'react-native';
import styles from './styles';
import WhiteButton from '../../../Buttons/WhiteButton/index';
import GreenCheckAnimation from '../../../../Lottie/GreenCheckAnimation';

class TimerModalStatus extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Animated.View
          style={[styles.greenCheck, { opacity: this.props.checkOpacity }]}
        >
          <GreenCheckAnimation />
        </Animated.View>
        <Animated.View
          style={{
            opacity: this.props.bodyOpacity,
            flex: 1,
          }}
        >
          <View style={styles.textContainer}>
            <Text style={styles.headerText}>{this.props.headerText}</Text>
            <Text style={styles.explanationText}>
              {this.props.explanationText}
            </Text>
          </View>
          <View style={styles.buttonContainer}>
            <WhiteButton
              text={this.props.buttonText}
              onPress={this.props.onPress}
              isLoading={this.props.isLoading}
            />
          </View>
        </Animated.View>
      </View>
    );
  }
}

TimerModalStatus.propTypes = {
  headerText: PropTypes.string.isRequired,
  onPress: PropTypes.func,
  explanationText: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  isLoading: PropTypes.bool,
  checkOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  bodyOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

TimerModalStatus.defaultProps = {
  isLoading: false,
  onPress: () => {},
};

export default TimerModalStatus;
