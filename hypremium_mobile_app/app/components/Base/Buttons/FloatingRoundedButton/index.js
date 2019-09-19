import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class FloatingRoundedButton extends Component {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        style={[
          styles.mainContainer,
          {
            backgroundColor: this.props.backgroundColor,
            bottom: this.props.bottomPercent,
          },
        ]}
      >
        <Text style={styles.text}>{this.props.title}</Text>
      </TouchableOpacity>
    );
  }
}

FloatingRoundedButton.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  backgroundColor: PropTypes.string,
  bottomPercent: PropTypes.string,
};

FloatingRoundedButton.defaultProps = {
  backgroundColor: '#000',
  bottomPercent: '5%',
};

export default FloatingRoundedButton;
