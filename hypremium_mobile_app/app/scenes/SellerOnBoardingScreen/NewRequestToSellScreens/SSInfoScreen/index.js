/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import SSInfoSCreenView from './views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class SSInfoScreen extends Component {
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
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SSEntryScreen,
        passProps: {
          accessedFromProfile: this.props.accessedFromProfile,
          userInformation: this.props.userInformation,
          address: this.props.address,
          userDriverIDContent: this.props.userDriverIDContent,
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

  skip() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SellerApplicationConfirmation,
        passProps: {
          accessedFromProfile: this.props.accessedFromProfile,
          userInformation: this.props.userInformation,
          address: this.props.address,
          userDriverIDContent: this.props.userDriverIDContent,
        },
        options: {
          popGesture: false,
          bottomTabs: { visible: false },
        },
      },
    });
  }

  render() {
    return (
      <SSInfoSCreenView
        popBack={this.popBack}
        continue={this.continue}
        skip={this.skip}
      />
    );
  }
}

SSInfoScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  userInformation: PropTypes.object.isRequired,
  address: PropTypes.object.isRequired,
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
};

export default SSInfoScreen;
