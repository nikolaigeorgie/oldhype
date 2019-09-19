import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Alert, Image, FlatList } from 'react-native';
import Modal from 'react-native-modal';
import { connect } from 'react-redux';
import { RNCamera } from 'react-native-camera';
import RNFS from 'react-native-fs';
import styles from './styles';
import { Images } from '../../../themes';
import CustomNavBar from '../../../components/Base/NavBars/CustomNavBar';
import DoneButton from './DoneButton';
import { trackScreenView } from '../../../lib/GoogleAnalytics';

const imageTypes = ['Front', 'Back', 'Side', 'Packaging', 'Defect', 'Tags'];

const photoItem = child => (
  <TouchableOpacity style={styles.activePhotoItem}>{child}</TouchableOpacity>
);

const filledPhotoItem = child => (
  <TouchableOpacity style={styles.inactivePhotoItem}>{child}</TouchableOpacity>
);

const renderItem = item => {
  if (imageTypes.includes(item.base64)) {
    return photoItem(<View />);
  }
  return filledPhotoItem(<View />);
};

class NewListingPhotoCaptureScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      selectedPhoto: '',
      photos: this.props.userPhotos,
      currentPhotoIndex: props.currentPhotoIndex,
      title: '',
    };
    this.takePicture = this.takePicture.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingPhotoCaptureScreen');
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps !== this.props) {
      // TODO: temporary fix for submitting drafts listing, which is new and no photos
      // this.setState({
      //   title: this.state.photos[nextProps.currentPhotoIndex].title,
      // });
    }
  }

  async capturePhoto(initialPhotosTaken) {
    const { photos, currentPhotoIndex } = this.state;
    const options = { quality: 0.5, base64: true };
    const data = await this.camera.takePictureAsync(options);
    const index = initialPhotosTaken
      ? currentPhotoIndex
      : currentPhotoIndex - 1;

    const path = await data.uri;
    await RNFS.readFile(path, 'base64');

    // Update state, and then refresh our props
    photos[index].base64 = data.base64;
    photos[index].url = data.uri;
    photos[index].title = this.props.userPhotos[index].title;

    return this.setState({
      photos,
      currentPhotoIndex: this.state.currentPhotoIndex + 1,
      title: photos[index].title,
      loading: false,
    });
  }

  async takePicture() {
    if (this.state.loading) return;
    const { initialPhotosTaken, userPhotos } = this.props;
    this.setState({ loading: true });
    if (this.camera) {
      if (initialPhotosTaken) {
        await this.capturePhoto(initialPhotosTaken);
        this.props.doneCapturing(this.state.photos);
      } else {
        if (this.state.currentPhotoIndex < userPhotos.length) {
          if (
            !this.state.photos.some(vendor =>
              imageTypes.includes(vendor.base64),
            )
          ) {
            return this.props.doneCapturing(this.state.photos);
          }
          await this.capturePhoto(initialPhotosTaken);
        } else {
          Alert.alert(
            'Max Photo Limit',
            `You may only take ${userPhotos.length} photos for this listing.`,
            [{ text: 'OK' }],
            { cancelable: false },
          );
        }
      }
    }
  }

  verifyLengthOfPhotos() {
    if (!this.state.photos.some(r => imageTypes.includes(r))) {
      this.props.doneCapturing(this.state.photos);
    }
  }

  renderPhotoOptions() {
    return this.state.title;
  }

  render() {
    return (
      <Modal
        isVisible={this.props.isVisible}
        style={{ flex: 1 }}
        backdropColor="white"
      >
        <View style={styles.container}>
          <CustomNavBar
            title={this.renderPhotoOptions()}
            leftImage={Images.backArrowIcon}
            height={55}
            fontWeight="200"
            fontSize={15}
            onPressLeft={this.props.close}
            letterSpacing={5}
          />

          <RNCamera
            ref={cam => {
              this.camera = cam;
            }}
            style={styles.preview}
            type={RNCamera.Constants.Type.back}
            flashMode={RNCamera.Constants.FlashMode.off}
            permissionDialogTitle="Permission to use camera"
            permissionDialogMessage="We need your permission to use your camera phone"
          />
          <View style={styles.photoGallery}>
            <View style={styles.photosListContainer}>
              <FlatList
                horizontal
                renderItem={({ item }) => renderItem(item)}
                data={this.state.photos}
                photo={this.state.selectedPhoto}
                onPress={photo => this.photoPressed(photo)}
                keyExtractor={(item, index) => index}
                style={styles.photosFlatList}
                contentContainerStyle={styles.horizontalPhotosListItems}
              />
            </View>

            <TouchableOpacity onPress={this.takePicture}>
              <Image source={Images.photoIcon} style={styles.cameraButton} />
            </TouchableOpacity>

            <DoneButton onPress={() => this.verifyLengthOfPhotos()} />
          </View>
        </View>
      </Modal>
    );
  }
}

NewListingPhotoCaptureScreen.propTypes = {
  close: PropTypes.func.isRequired,
  doneCapturing: PropTypes.func.isRequired,
  currentPhotoIndex: PropTypes.number.isRequired,
  isVisible: PropTypes.bool.isRequired,
  userPhotos: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      base64: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(NewListingPhotoCaptureScreen);
