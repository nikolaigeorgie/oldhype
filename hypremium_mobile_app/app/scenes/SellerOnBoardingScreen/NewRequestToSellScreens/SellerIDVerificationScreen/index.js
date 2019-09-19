import React, { PureComponent } from 'react';
import { InteractionManager } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { Images } from '../../../../themes';
import SellerIDVerificationScreenView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class SellerIDVerificationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      continueDisabled: true,
      photo:
        props.userDriverIDContent.photos[props.userDriverIDContent.positionOfID]
          .photo,
    };
    this.takePhoto = this.takePhoto.bind(this);
    this.popBack = this.popBack.bind(this);
  }

  componentDidMount() {
    InteractionManager.runAfterInteractions(() => {
      this.setState({ continueDisabled: false });
    });
  }

  takePhoto() {
    const { userDriverIDContent, isFromUpdateScreen } = this.props;
    if (userDriverIDContent.positionOfID === 'back' && isFromUpdateScreen) {
      this.navigateToScreen(Routes.SuccessScreen, userDriverIDContent);
      return;
    }

    if (userDriverIDContent.positionOfID === 'back') {
      this.navigateToScreen(Routes.SSInfoScreen, userDriverIDContent);
      return;
    }

    userDriverIDContent.positionOfID = 'back';
    this.navigateToScreen(
      Routes.SellerIDPhotoPromptScreen,
      userDriverIDContent,
    );
  }

  navigateToScreen(routeName, userDriverIDContent) {
    const {
      accessedFromProfile,
      userInformation,
      address,
      componentId,
      isFromUpdateScreen,
    } = this.props;
    Navigation.push(componentId, {
      component: {
        name: routeName,
        passProps: {
          accessedFromProfile,
          userInformation,
          address,
          userDriverIDContent,
          isFromUpdateScreen,
          toRoot: true,
        },
        options: {
          bottomTabs: {
            visible: false,
          },
        },
      },
    });
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <SellerIDVerificationScreenView
        componentId={this.props.componentId}
        promptImage={Images.offerIcon}
        takePhoto={this.takePhoto}
        photo={this.state.photo}
        continueDisabled={this.state.continueDisabled}
        positionOfID={this.props.userDriverIDContent.positionOfID}
        popBack={this.popBack}
      />
    );
  }
}

SellerIDVerificationScreen.defaultProps = {
  isFromUpdateScreen: false,
  userInformation: {},
};

SellerIDVerificationScreen.propTypes = {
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
  isFromUpdateScreen: PropTypes.bool,
};

export default SellerIDVerificationScreen;
