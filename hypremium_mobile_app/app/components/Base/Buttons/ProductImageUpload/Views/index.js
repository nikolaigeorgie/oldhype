import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View } from 'react-native';
import Image from 'react-native-fast-image';
import { Images, Colors } from '../../../../../themes';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';
import styles from './styles';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

class ProductImageUploadView extends PureComponent {
  renderAvatar() {
    if (this.props.uploadingImage) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    } else if (this.props.photos.photos_thumb.length !== 0) {
      return (
        <TouchableOpacity
          disabled={this.props.disabled}
          onPress={this.props.addImageSelected}
        >
          <Image
            style={styles.image}
            source={{ uri: safeImage(this.props.photos.photos_thumb) }}
          />
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        disabled={this.props.disabled}
        onPress={this.props.addImageSelected}
      >
        <Image
          style={styles.defaultImage}
          source={Images.plusTabIconUnselected}
        />
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <View
        style={[
          styles.imageContainer,
          this.props.redBorder && {
            borderWidth: 1,
            borderColor: Colors.red,
          },
        ]}
      >
        {this.renderAvatar()}
      </View>
    );
  }
}

ProductImageUploadView.propTypes = {
  addImageSelected: PropTypes.func.isRequired,
  uploadingImage: PropTypes.bool.isRequired,
  photos: PropTypes.shape({
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_original: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_iphone: PropTypes.arrayOf(PropTypes.string).isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  disabled: PropTypes.bool.isRequired,
  redBorder: PropTypes.bool.isRequired,
};

export default ProductImageUploadView;
