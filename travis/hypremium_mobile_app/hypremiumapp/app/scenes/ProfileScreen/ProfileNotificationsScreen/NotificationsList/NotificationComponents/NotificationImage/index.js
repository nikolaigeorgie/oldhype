import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import styles from './styles';
import FastImage from '../../../../../../components/FastImage';

class NotificationImage extends PureComponent {
  render() {
    const { image, isOrder, imageDimensions } = this.props;
    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.imageContainer,
            isOrder ? styles.orderStyle : {},
            { height: imageDimensions, width: imageDimensions },
          ]}
          removeClippedSubviews
        >
          <FastImage
            source={image}
            style={[styles.image]}
            resizeMode="contain"
          />
        </Animated.View>
      </View>
    );
  }
}

NotificationImage.propTypes = {
  image: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({ uri: PropTypes.string }),
    PropTypes.number,
  ]).isRequired,
  isOrder: PropTypes.bool,
  imageDimensions: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

NotificationImage.defaultProps = {
  isOrder: false,
};

export default NotificationImage;
