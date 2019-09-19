import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image, View } from 'react-native';
import { Images } from '../../../../../themes';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';
import styles from './styles';

class ProductImageUploadView extends PureComponent {
  renderAvatar() {
    if (this.props.uploadingImage) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    } else if (this.props.photos.length !== 0) {
      return (
        <TouchableOpacity
          disabled={this.props.disabled}
          onPress={this.props.addImageSelected}
        >
          <Image style={styles.image} source={{ uri: this.props.photos[0] }} />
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
    return <View style={styles.imageContainer}>{this.renderAvatar()}</View>;
  }
}

ProductImageUploadView.propTypes = {
  addImageSelected: PropTypes.func.isRequired,
  uploadingImage: PropTypes.bool.isRequired,
  photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  disabled: PropTypes.bool.isRequired,
};

export default ProductImageUploadView;
