import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class BottomModalButton extends PureComponent {
  render() {
    const {
      backgroundColor,
      marginBottom,
      borderTopEndRadius,
      borderTopStartRadius,
      borderBottomStartRadius,
      borderBottomEndRadius,
    } = this.props;
    return (
      <View
        style={[
          styles.containerView,
          {
            backgroundColor,
            marginBottom,
            borderTopEndRadius,
            borderTopStartRadius,
            borderBottomStartRadius,
            borderBottomEndRadius,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={this.props.onPress}
          disabled={this.props.disabled}
        >
          <Text style={this.props.disabled ? styles.disabledText : styles.text}>
            {this.props.text}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
}

BottomModalButton.propTypes = {
  disabled: PropTypes.bool,
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func,
  backgroundColor: PropTypes.string.isRequired,
  marginBottom: PropTypes.number,
  borderTopStartRadius: PropTypes.number,
  borderTopEndRadius: PropTypes.number,
  borderBottomStartRadius: PropTypes.number,
  borderBottomEndRadius: PropTypes.number,
};

BottomModalButton.defaultProps = {
  disabled: false,
  borderTopStartRadius: 0,
  borderTopEndRadius: 0,
  borderBottomStartRadius: 0,
  borderBottomEndRadius: 0,
  marginBottom: 0,
  onPress: () => {},
};

export default BottomModalButton;
