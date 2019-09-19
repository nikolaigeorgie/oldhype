import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class TransactionStatus extends Component {
  authenticationCircleColor() {
    let color = styles.greyBG;
    const { rejected, authenticated } = this.props;

    if (authenticated) {
      color = styles.greenBG;
    } else if (rejected) {
      color = styles.redBG;
    }
    return color;
  }

  processedCircleColor() {
    let color = styles.greyBG;
    const { processed, rejected, canceled } = this.props;

    if (rejected || canceled) {
      color = styles.redBG;
    } else if (processed) {
      color = styles.greenBG;
    }
    return color;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.section}>
          <View style={[styles.circle, this.authenticationCircleColor()]} />
          <Text style={styles.statusText}>Authenticated</Text>
        </View>
        <View style={styles.section}>
          <View style={[styles.circle, this.processedCircleColor()]} />
          <Text style={styles.statusText}>Processed</Text>
        </View>
      </View>
    );
  }
}

TransactionStatus.propTypes = {
  processed: PropTypes.bool.isRequired,
  authenticated: PropTypes.bool.isRequired,
  rejected: PropTypes.bool.isRequired,
  canceled: PropTypes.bool.isRequired,
};

export default TransactionStatus;
