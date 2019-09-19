import React, { PureComponent } from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { RNCamera } from 'react-native-camera';
import { Images } from '../../../themes';
import styles from './styles';
import SpinningCircleLoader from '../../../components/Lottie/SpinningCircleLoader';
import Scaled from '../../../themes/Scaled';

class PhotoCaptureScreenView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={this.props.popBack}
          >
            <Image style={styles.topIconImage} source={Images.backArrowIcon} />
          </TouchableOpacity>
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Capture Document</Text>
            <Text
              style={styles.headerSubtitle}
              numberOfLines={2}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {`Take a photo of the ${this.props.positionOfID} of your driver's
              license`}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={this.props.toggleFlash}
          >
            <Image
              style={styles.topIconImage}
              source={this.props.flashIsOn ? Images.flashMode : Images.noFlash}
            />
          </TouchableOpacity>
        </View>
        <RNCamera
          onCameraReady={this.props.onCameraReady}
          ref={this.props.cameraRef}
          style={styles.preview}
          type={RNCamera.Constants.Type.back}
          flashMode={
            this.props.flashIsOn
              ? RNCamera.Constants.FlashMode.on
              : RNCamera.Constants.FlashMode.off
          }
          permissionDialogTitle="Permission to use camera"
          permissionDialogMessage="We need your permission to use your camera phone"
        />
        <View style={styles.bottomContainer}>
          {this.props.captureDisabled ? (
            <View style={styles.loaderContainer}>
              <SpinningCircleLoader />
            </View>
          ) : (
            <TouchableOpacity
              onPress={this.props.takePicture}
              disabled={this.props.captureDisabled}
            >
              <Image
                style={styles.captureButton}
                source={Images.capturePhotoIcon}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }
}

PhotoCaptureScreenView.propTypes = {
  cameraRef: PropTypes.func.isRequired,
  takePicture: PropTypes.func.isRequired,
  positionOfID: PropTypes.string.isRequired,
  onCameraReady: PropTypes.func.isRequired,
  popBack: PropTypes.func.isRequired,
  toggleFlash: PropTypes.func.isRequired,
  flashIsOn: PropTypes.bool.isRequired,
  captureDisabled: PropTypes.bool.isRequired,
};

export default PhotoCaptureScreenView;
