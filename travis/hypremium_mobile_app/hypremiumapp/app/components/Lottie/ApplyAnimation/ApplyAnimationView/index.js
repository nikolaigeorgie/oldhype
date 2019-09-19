import React, { PureComponent } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import ApplyAnimation from '../../../../assets/Lottie/apply-check-animation.json';
import styles from './styles';

class ApplyAnimationView extends PureComponent {
  render() {
    return (
      <TouchableWithoutFeedback
        onPress={this.props.onPress}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        <View style={styles.animationContainer}>
          <Animation
            ref={animation => {
              this.animation = animation;
            }}
            style={styles.container}
            source={ApplyAnimation}
            progress={this.props.progress}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ApplyAnimationView.propTypes = {
  onPress: PropTypes.func.isRequired,
  progress: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default ApplyAnimationView;
