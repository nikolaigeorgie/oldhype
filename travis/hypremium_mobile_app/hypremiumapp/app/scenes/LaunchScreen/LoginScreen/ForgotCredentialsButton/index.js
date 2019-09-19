import React, { Component } from 'react';
import { TouchableOpacity, Text, Animated, Easing } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ForgotCredentialsButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0.0),
    };
  }

  toggleOpacity() {
    const endOpacity = this.props.visible ? 1.0 : 0.0;

    Animated.timing(this.state.opacity, {
      toValue: endOpacity,
      duration: 300,
      easing: Easing.easeIn,
    }).start();
  }

  render() {
    this.toggleOpacity();
    return (
      <Animated.View
        style={[
          styles.containerView,
          {
            opacity: this.state.opacity.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 1],
            }),
          },
        ]}
      >
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 30, right: 30 }}
          onPress={this.props.onPress}
          disabled={!this.props.visible}
        >
          <Text style={styles.text}>Forgot Credentials?</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

ForgotCredentialsButton.propTypes = {
  visible: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default ForgotCredentialsButton;
