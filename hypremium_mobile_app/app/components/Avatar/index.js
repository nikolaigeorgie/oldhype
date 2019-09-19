import React, { Component } from 'react';
import { ActionSheetIOS, Linking } from 'react-native';
import PropTypes from 'prop-types';
import ImagePicker from 'react-native-image-crop-picker';
import { connect } from 'react-redux';
import { Images, Scaled } from '../../themes';
import {
  updateUserAvatar,
  uploadUserAvatar,
} from '../../redux/User/Data/actions';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import {
  getCurrentUserAttributes,
  refreshUserInfo,
} from '../../lib/AmplifyUtils';
import { processAvatar, profileImage } from '../../lib/utils/UserUtils';
import { oneButtonAlert, twoButtonAlert } from '../../lib/utils/AlertUtils';

import AvatarView from './Views';

const E_PERMISSION_MISSING = 'E_PERMISSION_MISSING';

class Avatar extends Component {
  static permissionPopUpModal(permissionType) {
    twoButtonAlert(
      'Sorry',
      `You need to grant permission, for us to use your ${permissionType}`,
      {
        text: 'Cancel',
        onPress: null,
      },
      {
        text: 'Settings',
        onPress: () => Linking.openURL('app-settings:'),
      },
    );
  }

  constructor(props) {
    super(props);
    this.editAvatar = this.editAvatar.bind(this);
    this.state = {
      loading: false,
    };
  }

  editAvatar() {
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

  useCamera() {
    ImagePicker.openCamera({
      width: 200,
      height: 200,
      includeBase64: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
      cropping: true,
    })
      .then(async image => {
        this.setState({ loading: true });
        const { iphone } = await this.props.dispatch(
          uploadUserAvatar(image.data),
        );
        const source = { iphone };
        this.setState(
          {
            avatarSource: source,
          },
          () => this.updateProfilePicture(),
        );
      })
      .catch(err => {
        if (err.code === E_PERMISSION_MISSING) {
          Avatar.permissionPopUpModal('camera');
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
    })
      .then(async image => {
        this.setState({ loading: true });
        const { iphone } = await this.props.dispatch(
          uploadUserAvatar(image.data),
        );

        const source = { iphone };
        this.setState(
          {
            avatarSource: source,
          },
          () => this.updateProfilePicture(),
        );
      })
      .catch(err => {
        if (err.code === E_PERMISSION_MISSING) {
          Avatar.permissionPopUpModal('photo gallery');
        }
      });
  }

  async updateProfilePicture() {
    const { dispatch, uuid } = this.props;
    try {
      const source = (this.state.avatarSource || { iphone: '' }).iphone;
      // if user is signing up, the uuid is not in the state, and requires
      // to be pulled from session.
      if (this.props.isUserSignUp) {
        const { username: id } = await getCurrentUserAttributes();
        await dispatch(updateUserAvatar(id, source));
        this.props.isUserSignUp(source);
      } else {
        await dispatch(updateUserAvatar(uuid, source));
      }

      await dispatch(refreshUserInfo());
      this.setState({ loading: false });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
      this.setState({ loading: false });
    }
  }

  renderAvatar() {
    if (Number.isInteger(profileImage(processAvatar(this.props.avatar)))) {
      return Images.badgeLogo;
    }

    return profileImage(processAvatar(this.props.avatar));
  }

  render() {
    return (
      <AvatarView
        avatar={this.renderAvatar()}
        marginTop={this.props.marginTop}
        height={this.props.height}
        width={this.props.width}
        hasShadow={this.props.hasShadow}
        marginRight={this.props.marginRight}
        loading={this.state.loading}
        editAvatar={this.editAvatar}
        isDarkLoader={this.props.isDarkLoader}
      />
    );
  }
}

Avatar.propTypes = {
  height: PropTypes.number,
  width: PropTypes.number,
  marginTop: PropTypes.number,
  marginRight: PropTypes.number,
  hasShadow: PropTypes.bool,
  avatar: PropTypes.string,
  dispatch: PropTypes.func.isRequired,
  isUserSignUp: PropTypes.func,
  isDarkLoader: PropTypes.bool,
};

Avatar.defaultProps = {
  height: Scaled.screen.width * 0.2,
  width: Scaled.screen.width * 0.2,
  marginTop: 0,
  marginRight: 0,
  avatar: '',
  hasShadow: false,
  isUserSignUp: null,
  isDarkLoader: false,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Avatar);
