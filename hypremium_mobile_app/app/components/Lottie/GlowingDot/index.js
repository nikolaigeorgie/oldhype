import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import greenDot from '../../../assets/Lottie/greenDotGlow.json';
import redDot from '../../../assets/Lottie/redDotGlow.json';
import styles from './styles';

class GlowingDot extends PureComponent {
  constructor(props) {
    super(props);
    this.registerAnimationRef = this.registerAnimationRef.bind(this);
  }

  componentDidMount() {
    this.animation.play();
  }

  registerAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={[styles.parentContainer, { width: this.props.width }]}>
        <Animation
          ref={this.registerAnimationRef}
          source={this.props.isGreen ? greenDot : redDot}
          style={{}}
          loop
        />
      </View>
    );
  }
}

GlowingDot.propTypes = {
  isGreen: PropTypes.bool,
  width: PropTypes.number,
};

GlowingDot.defaultProps = {
  isGreen: false,
  width: 10,
};

export default GlowingDot;
