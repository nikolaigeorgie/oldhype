import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import InputAccessoryButtonView from './Views';

class InputAccessoryButton extends PureComponent {
  constructor(props) {
    super(props);
    this.height = new Animated.Value(0);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isValid !== this.props.isValid) {
      this.animateInputAccessoryButtonHeight(nextProps.isValid);
    }
  }

  animateInputAccessoryButtonHeight(isValid) {
    const MIN_HEIGHT = 0;
    const MAX_HEIGHT = 50;
    const DURATION = 150;

    Animated.timing(this.height, {
      toValue: isValid ? MAX_HEIGHT : MIN_HEIGHT,
      duration: DURATION,
    }).start();
  }

  render() {
    return (
      <InputAccessoryButtonView
        nativeID={this.props.nativeID}
        onPress={this.props.onPress}
        height={this.height}
        text={this.props.text}
        disabled={this.props.disabled}
        isLoading={this.props.isLoading}
      />
    );
  }
}

InputAccessoryButton.propTypes = {
  nativeID: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  isValid: PropTypes.bool.isRequired,
  text: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
};

InputAccessoryButton.defaultProps = {
  disabled: false,
  isLoading: false,
};

export default InputAccessoryButton;
