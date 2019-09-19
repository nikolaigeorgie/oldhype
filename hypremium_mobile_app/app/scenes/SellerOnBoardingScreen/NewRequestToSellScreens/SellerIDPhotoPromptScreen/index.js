import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import SellerIDPhotoPromptScreenView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class SellerIDPhotoPromptScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.takePhoto = this.takePhoto.bind(this);
    this.popBack = this.popBack.bind(this);
    this.navigateToScreen = this.navigateToScreen.bind(this);
  }

  takePhoto() {
    this.navigateToScreen(Routes.PhotoCaptureScreen);
  }

  navigateToScreen(routeName) {
    const {
      accessedFromProfile,
      userInformation,
      address,
      userDriverIDContent,
      isFromUpdateScreen,
    } = this.props;

    Navigation.push(this.props.componentId, {
      component: {
        name: routeName,
        options: {
          popGesture: false,
          bottomTabs: {
            visible: false,
          },
        },
        passProps: {
          isFromUpdateScreen,
          accessedFromProfile,
          userInformation,
          address,
          userDriverIDContent,
        },
      },
    });
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  renderNavBlurbText() {
    if (this.props.userDriverIDContent.positionOfID === 'front') {
      return "Please take a picture of your driver's license to verify your identity. You will be guided through this process.";
    }
    return '';
  }

  render() {
    return (
      <SellerIDPhotoPromptScreenView
        navBlurbText={this.renderNavBlurbText()}
        takePhoto={this.takePhoto}
        popBack={this.popBack}
        positionOfID={this.props.userDriverIDContent.positionOfID}
      />
    );
  }
}

SellerIDPhotoPromptScreen.defaultProps = {
  address: {},
  userInformation: {},
  accessedFromProfile: false,
};

SellerIDPhotoPromptScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  accessedFromProfile: PropTypes.bool,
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
  }),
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
};

export default SellerIDPhotoPromptScreen;
