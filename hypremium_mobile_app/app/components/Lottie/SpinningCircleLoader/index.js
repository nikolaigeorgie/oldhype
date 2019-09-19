import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import loaderWhite from '../../../assets/Lottie/spinningCircleLoaderLight.json';
import loaderBlack from '../../../assets/Lottie/spinningCircleLoaderDark.json';
import styles from './styles';

class SpinningCircleLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.createAnimationRef = this.createAnimationRef.bind(this);
  }
  componentDidMount() {
    this.animation.play();
  }

  createAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    if (this.props.isFullScreen) {
      return (
        <View style={styles.fullScreenLoader}>
          <Animation
            ref={this.createAnimationRef}
            source={this.props.isDark ? loaderBlack : loaderWhite}
            style={{}}
            loop
          />
        </View>
      );
    }
    return (
      <Animation
        ref={this.createAnimationRef}
        source={this.props.isDark ? loaderBlack : loaderWhite}
        style={{}}
        loop
      />
    );
  }
}

SpinningCircleLoader.propTypes = {
  isDark: PropTypes.bool,
  isFullScreen: PropTypes.bool,
};

SpinningCircleLoader.defaultProps = {
  isDark: false,
  isFullScreen: false,
};

export default SpinningCircleLoader;
