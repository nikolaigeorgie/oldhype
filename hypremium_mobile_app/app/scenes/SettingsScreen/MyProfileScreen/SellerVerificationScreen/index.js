import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import SellerVerificationScreenView from './Views/';
import { Images } from '../../../../themes';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

const HEADERS = [
  {
    title: 'Seller Verification',
    image: Images.badgeLogo,
  },
];

class SellerVerificationScreen extends Component {
  constructor(props) {
    super(props);
    const data = [
      [
        {
          title: 'U.S. Government ID',
          action: async () => {
            await Navigation.push(this.props.componentId, {
              component: {
                name: Routes.SellerIDPhotoPromptScreen,
                options: {
                  bottomTabs: {
                    visible: false,
                  },
                },
                passProps: {
                  isFromUpdateScreen: true,
                  userDriverIDContent: {
                    photos: {
                      front: { base64: '', photo: '' },
                      back: { base64: '', photo: '' },
                    },
                    positionOfID: 'front',
                  },
                },
              },
            });
          },
        },
        {
          title: 'Last Four Social',
          action: async () => {
            await Navigation.push(this.props.componentId, {
              component: {
                name: Routes.SSNUpdateScreen,
                options: {
                  bottomTabs: {
                    visible: false,
                  },
                },
              },
            });
          },
        },
      ],
    ];
    this.state = {
      data,
    };
  }

  render() {
    return (
      <SellerVerificationScreenView
        data={this.state.data}
        componentId={this.props.componentId}
        headers={HEADERS}
      />
    );
  }
}

SellerVerificationScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default SellerVerificationScreen;
