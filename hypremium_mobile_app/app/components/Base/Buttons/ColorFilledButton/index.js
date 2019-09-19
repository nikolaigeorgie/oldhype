import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import { Colors } from '../../../../themes';
import styles from './styles';

class ColorFilledButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={[
          styles.mainContainer,
          {
            backgroundColor: this.props.backgroundColor,
          },
          this.props.hasMaxWidth && { maxWidth: this.props.maxWidth },
        ]}
        onPress={this.props.onPress}
      >
        <Text
          style={[
            styles.text,
            {
              fontSize: this.props.fontSize,
              letterSpacing: this.props.letterSpacing,
            },
          ]}
        >
          {this.props.title}
        </Text>
      </TouchableOpacity>
    );
  }
}

ColorFilledButton.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  fontSize: PropTypes.number,
  letterSpacing: PropTypes.number,
  backgroundColor: PropTypes.string,
  maxWidth: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  hasMaxWidth: PropTypes.bool,
};

ColorFilledButton.defaultProps = {
  fontSize: 13,
  letterSpacing: 1.5,
  backgroundColor: Colors.green,
  hasMaxWidth: false,
  maxWidth: 250,
};

export default ColorFilledButton;
