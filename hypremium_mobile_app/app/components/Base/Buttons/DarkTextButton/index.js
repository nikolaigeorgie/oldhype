import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader';

class DarkTextButton extends PureComponent {
  renderButtonContent() {
    if (this.props.loading) {
      return <SpinningCircleLoader />;
    }

    return (
      <Text style={[styles.text, this.props.disabled && styles.disabledText]}>
        {this.props.buttonText}
      </Text>
    );
  }
  render() {
    return (
      <TouchableOpacity
        style={[
          styles.containerView,
          this.props.disabled ? styles.disabled : styles.enabled,
        ]}
        onPress={this.props.onPress}
        disabled={this.props.disabled}
      >
        {this.renderButtonContent()}
      </TouchableOpacity>
    );
  }
}

DarkTextButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
};

DarkTextButton.defaultProps = {
  disabled: false,
  loading: false,
};

export default DarkTextButton;
