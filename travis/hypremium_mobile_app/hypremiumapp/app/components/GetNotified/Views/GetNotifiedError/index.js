import React, { PureComponent } from 'react';
import { View, Animated, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import RedXAnimation from '../../../Lottie/RedXAnimation';
import styles from './styles';

class GetNotifiedError extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.props.opacity }]}
      >
        <View style={styles.headerContainer}>
          <View style={styles.animation}>
            <RedXAnimation />
          </View>
          <Text style={styles.headerTitle}>Error</Text>
          <Text style={styles.headerSubtitle}>Please try again.</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={this.props.closeModal}>
          <Text style={styles.cancelText}>Confirm</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

GetNotifiedError.propTypes = {
  closeModal: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default GetNotifiedError;
