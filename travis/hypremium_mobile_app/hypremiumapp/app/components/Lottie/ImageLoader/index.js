import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../assets/Lottie/lottie-image-loading.json';
import styles from './styles';

class ImageLoader extends Component {
  componentDidMount() {
    this.animation.play();
  }

  render() {
    return (
      <View style={styles.parentContainer}>
        <View>
          <Animation
            ref={animation => {
              this.animation = animation;
            }}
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

ImageLoader.defaultProps = {
  width: 150,
  height: 150,
};

ImageLoader.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
};

export default ImageLoader;
