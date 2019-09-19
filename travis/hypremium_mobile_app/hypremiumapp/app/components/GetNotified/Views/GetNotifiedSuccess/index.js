import React, { PureComponent } from 'react';
import { View, Animated, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import GreenCheckAnimation from '../../../Lottie/GreenCheckAnimation';

class GetNotifiedSuccess extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.props.opacity }]}
      >
        <View style={styles.headerContainer}>
          <View style={styles.animation}>
            <GreenCheckAnimation />
          </View>
          <View style={styles.descriptionContainer}>
            <Text
              style={styles.headerTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.4}
            >
              Get Notified
            </Text>
            <Text
              style={styles.headerSubtitle}
              numberOfLines={2}
              adjustsFontSizeToFit
              minimumFontScale={0.1}
            >
              You will be notified once this size is available.
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.button} onPress={this.props.closeModal}>
          <Text style={styles.cancelText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

GetNotifiedSuccess.propTypes = {
  closeModal: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default GetNotifiedSuccess;
