import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ReleaseCountDownView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{this.props.endTime}</Text>
        </View>
        <View style={styles.labelContainer}>
          <Text style={styles.labelText}>DAYS</Text>
          <Text style={styles.labelText}>HOURS</Text>
          <Text style={styles.labelText}>MIN</Text>
          <Text style={styles.labelText}>SECONDS</Text>
        </View>
      </View>
    );
  }
}

ReleaseCountDownView.propTypes = {
  endTime: PropTypes.string.isRequired,
};

export default ReleaseCountDownView;
