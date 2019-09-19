import React, { PureComponent } from 'react';
import { View, Animated, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader';

class GetNotifiedPrompt extends PureComponent {
  constructor(props) {
    super(props);

    this.renderConfirm = this.renderConfirm.bind(this);
  }

  renderConfirm() {
    if (this.props.loading) {
      return (
        <View style={styles.button}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return (
      <TouchableOpacity
        style={styles.button}
        onPress={this.props.confirmPressed}
      >
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.props.opacity }]}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Get Notified</Text>
          <Text style={styles.headerSubtitle}>
            You will be notified once this size is available.
          </Text>
        </View>
        {this.renderConfirm()}
        <TouchableOpacity
          style={styles.button}
          onPress={this.props.offerPressed}
        >
          <Text style={styles.buttonText}>Make Offer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={this.props.closeModal}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

GetNotifiedPrompt.propTypes = {
  confirmPressed: PropTypes.func.isRequired,
  offerPressed: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default GetNotifiedPrompt;
