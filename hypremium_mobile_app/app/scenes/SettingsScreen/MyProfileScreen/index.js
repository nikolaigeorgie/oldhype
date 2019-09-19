import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import connect from 'react-redux/es/connect/connect';
import MyProfileScreenView from './views';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import { oneButtonAlert } from '../../../lib/utils/AlertUtils';
import { Colors, Images } from '../../../themes';

const FB = 'Facebook';
const Google = 'Google';

class MyProfileScreen extends Component {
  static isFederatedIdentity(id) {
    return id.includes(FB) || id.includes(Google);
  }
  constructor(props) {
    super(props);
    this.handleSellerStatus = this.handleSellerStatus.bind(this);
    this.handleFederatedIdentities = this.handleFederatedIdentities.bind(this);
    this.renderFederatedIdentityMessage = this.renderFederatedIdentityMessage.bind(
      this,
    );
    Navigation.events().bindComponent(this);

    const data = [
      [
        { title: 'Edit Profile', action: this.handleFederatedIdentities },
        { title: 'Vacation Mode', action: this.handleSellerStatus },
        {
          title: 'Seller Verification',
          action: async () => {
            if (
              this.props.sellerStatus !== 'approved' &&
              this.props.sellerStatus !== 'pending'
            ) {
              oneButtonAlert(
                '',
                'Apply to be a seller to access Seller Verification screen',
                { text: 'continue' },
              );
              return;
            }
            await Navigation.push(this.props.componentId, {
              component: {
                name: Routes.SellerVerificationScreen,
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

  componentDidAppear() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
  }

  async handleSellerStatus() {
    if (this.props.sellerStatus === 'approved') {
      await Navigation.push(this.props.componentId, {
        component: {
          name: Routes.VacationModeScreen,
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    } else {
      oneButtonAlert('', 'Apply to be a seller to access Vacation Mode', {
        text: 'continue',
      });
    }
  }
  async handleFederatedIdentities() {
    if (MyProfileScreen.isFederatedIdentity(this.props.uuid)) {
      oneButtonAlert('Sorry', this.renderFederatedIdentityMessage(), {
        text: 'Continue',
        onPress: null,
      });
    } else {
      await Navigation.push(this.props.componentId, {
        component: {
          name: Routes.EditProfileScreen,
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }
  }

  renderFederatedIdentityMessage() {
    return `${
      this.props.uuid.includes(FB) ? FB : Google
    } users cannot edit their profile.`;
  }

  render() {
    return (
      <MyProfileScreenView
        data={this.state.data}
        componentId={this.props.componentId}
        headers={this.props.headers}
      />
    );
  }
}

MyProfileScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  sellerStatus: PropTypes.string.isRequired,
  uuid: PropTypes.string.isRequired,
  headers: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  sellerStatus: state.user.sellerProfile.state,
  headers: [
    {
      title: state.user.data.fullName,
      image: Images.badgeLogo,
    },
  ],
});

export default connect(
  mapStateToProps,
  null,
)(MyProfileScreen);
