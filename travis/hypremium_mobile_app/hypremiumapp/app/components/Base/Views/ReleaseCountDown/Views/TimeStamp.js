import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class TimeStamp extends PureComponent {
  render() {
    return (
      <View>
        <Text style={styles.time}>{this.props.time}</Text>
        <Text style={styles.label}>{this.props.label}</Text>
      </View>
    );
  }
}

TimeStamp.propTypes = {
  time: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

export default TimeStamp;
