import React, { PureComponent } from 'react';
import { ActionSheetIOS } from 'react-native';
import PropTypes from 'prop-types';
import ImagePicker from 'react-native-image-crop-picker';
import ProductImageUploadView from './Views';
import { uploadListingPhoto } from '../../../../redux/Inventory/Listings/actions';
import { reportError } from '../../../../redux/Errors/actions';
import connect from 'react-redux/es/connect/connect';

class ProductImageUpload extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      uploadingImage: false,
    };

    this.addImageSelected = this.addImageSelected.bind(this);
    this.usePhotoGallery = this.usePhotoGallery.bind(this);
    this.uploadImage = this.uploadImage.bind(this);
    this.useCamera = this.useCamera.bind(this);
  }

  addImageSelected() {
    const options = {
      options: ['Use Camera', 'Open Photo Gallery', 'Cancel'],
      cancelButtonIndex: 2,
      title: 'Select Profile Image',
    };

    ActionSheetIOS.showActionSheetWithOptions(options, result => {
      switch (result) {
        case 0:
          this.useCamera();
          break;
        case 1:
          this.usePhotoGallery();
          break;
        default:
          break;
      }
    });
  }

  usePhotoGallery() {
    ImagePicker.openPicker({
      width: 200,
      height: 200,
      includeBase64: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
      cropping: true,
    }).then(this.uploadImage);
  }

  async uploadImage(image) {
    const { dispatch } = this.props;
    this.setState({ uploadingImage: true });
    try {
      const { url } = await dispatch(uploadListingPhoto(image.data));
      this.props.photoUploadedCompleted(url);
    } catch (error) {
      await this.props.dispatch(reportError(error));
    }
    this.setState({ uploadingImage: false });
  }

  useCamera() {
    ImagePicker.openCamera({
      width: 200,
      height: 200,
      includeBase64: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
      cropping: true,
    }).then(this.uploadImage);
  }

  render() {
    return (
      <ProductImageUploadView
        disabled={this.props.disabled}
        uploadingImage={this.state.uploadingImage}
        photos={this.props.photos}
        addImageSelected={this.addImageSelected}
      />
    );
  }
}

ProductImageUpload.propTypes = {
  dispatch: PropTypes.func.isRequired,
  photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  photoUploadedCompleted: PropTypes.func,
  disabled: PropTypes.bool,
};

ProductImageUpload.defaultProps = {
  disabled: false,
  photoUploadedCompleted: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(ProductImageUpload);
