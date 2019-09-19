import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Image from 'react-native-fast-image';
import ImageLoader from '../Lottie/ImageLoader';
import styles from './styles';

export default class FastImage extends PureComponent {
  render() {
    return (
      <View style={this.props.style}>
        <View style={styles.imageContainer}>
          <Image {...this.props} style={this.props.style} />
        </View>
      </View>
    );
  }
}

FastImage.propTypes = {
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
};
