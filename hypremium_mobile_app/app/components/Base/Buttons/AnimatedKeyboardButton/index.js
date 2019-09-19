import React, { Component } from 'react';
import { TouchableOpacity, Text, Animated, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import Colors from '../../../../themes/Colors';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader/index';

const KEYBOARD_SPEED = 380;
const BUTTON_TOGGLING_SPEED = 150;

class AnimatedKeyboardButton extends Component {
  constructor(props) {
    super(props);

    this.state = {
      animatedBottomOffset: new Animated.Value(0),
      buttonOpacity: new Animated.Value(0),
      isMidAnimation: false,
    };

    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.animateButton = this.animateButton.bind(this);
    this.toggleOpacity = this.toggleOpacity.bind(this);
  }

  componentWillMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isVisible !== this.props.isVisible) {
      const currentOffset = this.state.animatedBottomOffset._value;
      const offset = nextProps.isVisible
        ? this.props.height
        : -this.props.height;
      this.animateButton(offset + currentOffset, BUTTON_TOGGLING_SPEED);
      this.toggleOpacity();
    }
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  keyboardWillShow(e) {
    const buttonBottomOffset = this.props.isVisible
      ? e.endCoordinates.height
      : e.endCoordinates.height - this.props.height;

    this.animateButton(buttonBottomOffset, KEYBOARD_SPEED);
    this.state.animatedBottomOffset.setValue(buttonBottomOffset);
  }

  keyboardWillHide(e) {
    const endButtonOffset = e.endCoordinates.height - this.props.height;
    this.animateButton(endButtonOffset, KEYBOARD_SPEED);
    this.state.animatedBottomOffset.setValue(endButtonOffset);
  }

  animateButton(toValue, speed) {
    this.setState({ isMidAnimation: true }, () => {
      Animated.timing(this.state.animatedBottomOffset, {
        toValue,
        duration: speed,
        delay: 0,
      }).start(() => {
        this.setState({ isMidAnimation: false });
      });
    });
  }

  toggleOpacity() {
    const startValue = this.state.buttonOpacity._value;
    const toValue = startValue === 1 ? 0 : 1;

    Animated.timing(this.state.buttonOpacity, {
      toValue,
      duration: BUTTON_TOGGLING_SPEED,
      delay: 0,
    }).start(() => {
      this.state.buttonOpacity.setValue(toValue);
    });
  }

  render() {
    return (
      <Animated.View
        style={[
          styles.containerView,
          {
            height: this.props.height,
            backgroundColor: this.props.backgroundColor,
            bottom: this.state.animatedBottomOffset,
            opacity: this.state.buttonOpacity,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={this.props.onPress}
          disabled={this.state.isMidAnimation}
        >
          {!this.props.isLoading && (
            <Text style={styles.text}>CASH OUT NOW</Text>
          )}
          {this.props.isLoading && <SpinningCircleLoader />}
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

AnimatedKeyboardButton.propTypes = {
  height: PropTypes.number,
  backgroundColor: PropTypes.string,
  isVisible: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

AnimatedKeyboardButton.defaultProps = {
  height: 50,
  backgroundColor: Colors.green,
  isLoading: false,
};

export default AnimatedKeyboardButton;
