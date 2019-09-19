import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import styles from './styles';

class ImageCarousalCardView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={{ uri: this.props.url }}
          resizeMode="contain"
        />
      </View>
    );
  }
}

ImageCarousalCardView.propTypes = {
  url: PropTypes.string.isRequired,
};

export default ImageCarousalCardView;
