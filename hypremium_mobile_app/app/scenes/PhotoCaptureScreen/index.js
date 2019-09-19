import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { InteractionManager } from 'react-native';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import PhotoCaptureScreenView from './Views';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import { oneButtonAlert } from '../../lib/utils/AlertUtils';

class PhotoCaptureScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      flashIsOn: false,
      captureDisabled: true,
    };
    this.onCameraReady = this.onCameraReady.bind(this);
    this.registerCameraRef = this.registerCameraRef.bind(this);
    this.takePicture = this.takePicture.bind(this);
    this.popBack = this.popBack.bind(this);
    this.toggleFlash = this.toggleFlash.bind(this);
  }

  onCameraReady() {
    InteractionManager.runAfterInteractions(() => {
      this.setState({ captureDisabled: false });
    });
  }

  toggleFlash() {
    this.setState({ flashIsOn: !this.state.flashIsOn });
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  async takePicture() {
    if (!this.camera || this.state.captureDisabled) return;
    const options = { quality: 0.5, base64: true };
    await this.setState({ captureDisabled: true });
    try {
      const { uri, base64 } = await this.camera.takePictureAsync(options);
      const {
        accessedFromProfile,
        userInformation,
        address,
        componentId,
        userDriverIDContent,
        isFromUpdateScreen,
      } = this.props;

      userDriverIDContent.photos[userDriverIDContent.positionOfID].photo = uri;
      userDriverIDContent.photos[
        userDriverIDContent.positionOfID
      ].base64 = base64;

      Navigation.push(componentId, {
        component: {
          name: Routes.SellerIDVerificationScreen,
          options: {
            popGesture: false,
            bottomTabs: { visible: false },
          },
          passProps: {
            accessedFromProfile,
            userInformation,
            address,
            userDriverIDContent,
            isFromUpdateScreen,
          },
        },
      });

      await this.setState({ captureDisabled: false });
    } catch (err) {
      reportError(err);
      oneButtonAlert('', 'Something went wrong, please try again.', {
        text: 'continue',
      });

      await this.setState({ captureDisabled: false });
    }
  }

  registerCameraRef(ref) {
    this.camera = ref;
  }

  render() {
    return (
      <PhotoCaptureScreenView
        takePicture={this.takePicture}
        cameraRef={this.registerCameraRef}
        positionOfID={this.props.userDriverIDContent.positionOfID}
        toggleFlash={this.toggleFlash}
        flashIsOn={this.state.flashIsOn}
        onCameraReady={this.onCameraReady}
        popBack={this.popBack}
        captureDisabled={this.state.captureDisabled}
      />
    );
  }
}

(PhotoCaptureScreen.defaultProps = {
  userInformation: {},
}),
  (PhotoCaptureScreen.propTypes = {
    componentId: PropTypes.string.isRequired,
    accessedFromProfile: PropTypes.bool.isRequired,
    userInformation: PropTypes.shape({
      legalName: PropTypes.string,
      gender: PropTypes.number,
      dateOfBirth: PropTypes.instanceOf(Date),
      phoneNumber: PropTypes.string,
    }),
    address: PropTypes.shape({
      id: PropTypes.number,
      city: PropTypes.string,
      street_address: PropTypes.string,
      zip: PropTypes.string,
      state: PropTypes.string,
    }).isRequired,
    userDriverIDContent: PropTypes.shape({
      positionOfID: PropTypes.string.isRequired,
      photos: PropTypes.shape({
        front: PropTypes.shape({
          base64: PropTypes.string,
          photo: PropTypes.string,
        }),
        back: PropTypes.shape({
          base64: PropTypes.string,
          photo: PropTypes.string,
        }),
      }).isRequired,
    }).isRequired,
    isFromUpdateScreen: PropTypes.bool.isRequired,
  });

export default PhotoCaptureScreen;
