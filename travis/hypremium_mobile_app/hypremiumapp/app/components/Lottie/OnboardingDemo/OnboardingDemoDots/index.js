import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import Icons from '../../../../assets/Lottie/OnboardingDots.json';
import styles from './styles';

class OnboardingDemoDots extends Component {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.dotsContainer}>
          <Animation
            progress={this.props.progress}
            ref={animation => {
              this.animation = animation;
            }}
            source={Icons}
            style={styles.animation}
          />
        </View>
      </View>
    );
  }
}

OnboardingDemoDots.propTypes = {
  progress: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};
export default OnboardingDemoDots;
