import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import Bell from '../../../assets/Lottie/BellAnimation.json';
import styles from './styles';

class BellAnimation extends Component {
  componentDidMount() {
    if (this.props.notifications > 0) {
      this.animation.play();
    }
  }
  render() {
    return (
      <View style={styles.parentContainer}>
        <Animation
          ref={animation => {
            this.animation = animation;
          }}
          source={Bell}
          style={styles.animation}
          loop
        />
      </View>
    );
  }
}

BellAnimation.propTypes = {
  notifications: PropTypes.number.isRequired,
};

export default BellAnimation;
