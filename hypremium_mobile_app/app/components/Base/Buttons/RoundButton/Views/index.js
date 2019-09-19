import React, { PureComponent } from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class RoundButtonView extends PureComponent {
  render() {
    const { touchId, faceId, isGoogleImage, isFacebookImage } = this.props;
    let imageStyles = styles.image;
    if (touchId) imageStyles = styles.touchId;
    if (faceId) imageStyles = styles.faceId;
    if (isGoogleImage) imageStyles = styles.google;
    if (isFacebookImage) imageStyles = styles.facebook;

    return (
      <View style={styles.mainContainer}>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={this.props.onPress}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <Image
            source={this.props.image}
            style={imageStyles}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    );
  }
}

RoundButtonView.propTypes = {
  image: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
  touchId: PropTypes.bool.isRequired,
  faceId: PropTypes.bool.isRequired,
  isFacebookImage: PropTypes.bool,
  isGoogleImage: PropTypes.bool,
};

RoundButtonView.defaultProps = {
  isFacebookImage: false,
  isGoogleImage: false,
};

export default RoundButtonView;
