import React, { PureComponent } from 'react';
import { View, Animated, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import GreenCheckAnimation from '../../../../../Lottie/GreenCheckAnimation/index';

class GetNotifiedSuccess extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          styles.container,
          {
            zIndex: this.props.zIndex,
            opacity: this.props.opacity,
          },
        ]}
      >
        <View style={styles.imageContainer}>
          {this.props.isSuccess && <GreenCheckAnimation />}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>Confirmed.</Text>
          <Text style={styles.explanationText}>
            {'You will be notified once this size \n is available.'}
          </Text>
        </View>
      </Animated.View>
    );
  }
}

GetNotifiedSuccess.propTypes = {
  opacity: PropTypes.shape({
    _value: PropTypes.number,
  }).isRequired,
  isSuccess: PropTypes.bool.isRequired,
  zIndex: PropTypes.number.isRequired,
};

export default GetNotifiedSuccess;
