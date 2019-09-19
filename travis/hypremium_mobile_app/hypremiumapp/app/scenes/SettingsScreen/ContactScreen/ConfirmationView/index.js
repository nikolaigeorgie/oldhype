import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Animated, View, Text } from 'react-native';
import GreenCheckAnimation from '../../../../components/Lottie/GreenCheckAnimation/index';
import styles from './styles';

class ConfirmationView extends Component {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.topSpacer} />
        <Animated.View
          style={[
            styles.animatedItemContainer,
            { opacity: this.props.checkOpacity },
          ]}
        >
          <GreenCheckAnimation style={styles.greenCheck} />
        </Animated.View>
        <Animated.View
          style={[
            styles.animatedItemContainer,
            { opacity: this.props.thankYouOpacity },
          ]}
        >
          <Text style={styles.thankYouText}>Thank You.</Text>
        </Animated.View>
        <Animated.View
          style={[
            styles.animatedItemContainer,
            styles.inquiry,
            { opacity: this.props.inquiryOpacity },
          ]}
        >
          <Text style={styles.inquiryText}>
            Your inquiry will be {'\n'} responded to within 24 hours.
          </Text>
        </Animated.View>
        <View style={styles.bottomSpacer} />
      </View>
    );
  }
}

ConfirmationView.propTypes = {
  checkOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  thankYouOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  inquiryOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

export default ConfirmationView;
