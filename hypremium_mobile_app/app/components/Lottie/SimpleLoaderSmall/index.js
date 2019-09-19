import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../assets/Lottie/lottie-loader-dots.json';
import styles from './styles';

class SimpleLoaderSmall extends PureComponent {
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
      <View style={styles.parentContainer}>
        <View>
          <Animation
            ref={this.registerAnimationRef}
            style={[
              {
                width: this.props.width,
                height: this.props.height,
              },
              styles.animation,
            ]}
            source={lottieLoader}
            loop
          />
        </View>
      </View>
    );
  }
}

SimpleLoaderSmall.defaultProps = {
  width: 150,
  height: 150,
};

SimpleLoaderSmall.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
};

export default SimpleLoaderSmall;
