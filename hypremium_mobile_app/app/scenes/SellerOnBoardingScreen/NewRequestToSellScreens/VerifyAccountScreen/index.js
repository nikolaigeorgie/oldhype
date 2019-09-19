/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import VerifyAccountScreenView from './views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class VerifyAccountScreen extends Component {
  constructor(props) {
    super(props);
    this.popBack = this.popBack.bind(this);
    this.continue = this.continue.bind(this);
    this.skip = this.skip.bind(this);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  continue() {
    this.navigateToScreen(Routes.SellerIDPhotoPromptScreen);
  }

  skip() {
    this.navigateToScreen(Routes.SSInfoScreen);
  }

  navigateToScreen(routeName) {
    const {
      userInformation,
      accessedFromProfile,
      address,
      componentId,
    } = this.props;

    Navigation.push(componentId, {
      component: {
        name: routeName,
        passProps: {
          accessedFromProfile,
          userInformation,
          address,
          userDriverIDContent: {
            photos: {
              front: { base64: '', photo: '' },
              back: { base64: '', photo: '' },
            },
            positionOfID: 'front',
          },
        },
        options: {
          popGesture: false,
          bottomTabs: {
            visible: false,
          },
        },
      },
    });
  }

  render() {
    return (
      <VerifyAccountScreenView
        continue={this.continue}
        skip={this.skip}
        popBack={this.popBack}
      />
    );
  }
}

VerifyAccountScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  userInformation: PropTypes.shape({
    legalName: PropTypes.string.isRequired,
    gender: PropTypes.number.isRequired,
    dateOfBirth: PropTypes.instanceOf(Date).isRequired,
    phoneNumber: PropTypes.string.isRequired,
  }).isRequired,
  address: PropTypes.shape({
    id: PropTypes.number,
    city: PropTypes.string,
    street_address: PropTypes.string,
    zip: PropTypes.string,
    state: PropTypes.string,
  }).isRequired,
};

export default VerifyAccountScreen;
