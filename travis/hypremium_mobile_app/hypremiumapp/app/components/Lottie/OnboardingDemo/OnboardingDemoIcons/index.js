import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import Icons from '../../../../assets/Lottie/OnboardingIcons.json';
import styles from './styles';

class OnboardingDemoIcons extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Animation
          progress={this.props.progress}
          source={Icons}
          style={styles.animation}
        />
      </View>
    );
  }
}

OnboardingDemoIcons.propTypes = {
  progress: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default OnboardingDemoIcons;
