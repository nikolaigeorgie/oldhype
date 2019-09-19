import React, { PureComponent } from 'react';
import { Animated, View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import Intercom from 'react-native-intercom';
import SettingsNavBar from '../../components/Base/NavBars/SettingsNavBar';
import SettingsList from '../../components/Base/Lists/SettingsList';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import { userLogout } from '../../redux/Root/actions';
import styles from './styles';
import { Colors, Images } from '../../themes';

const APP_UNMOUNT_TIMEOUT = 500;
const HEADERS = [
  {
    title: 'Account',
    image: Images.badgeLogo,
  },
  {
    title: 'Support',
    image: Images.infoOutlineIcon,
    imageStyles: { tintColor: '#000', height: 28, width: 28 },
  },
];

class SettingsScreen extends PureComponent {
  constructor(props) {
    super(props);
    const data = [
      [
        {
          title: 'My Profile',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.MyProfileScreen,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'Payment Method',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.PaymentSettingsScreen,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'Notifications',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.NotificationSettingsScreen,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'My Sizes',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.MySizesScreen,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'My Brands',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.MyBrandsScreen,
                options: {
                  popGesture: false,
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'My Addresses',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.MyAddressesScreen,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
      ],
      [
        {
          title: 'Contact Us',
          action: () => Intercom.displayConversationsList(),
        },
        { title: 'FAQ', action: () => Intercom.displayHelpCenter() },
        {
          title: 'Terms of Service',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.TermsOfService,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
        {
          title: 'Privacy Policy',
          action: () =>
            Navigation.push(this.props.componentId, {
              component: {
                name: Routes.PrivacyPolicy,
                options: {
                  bottomTabs: { visible: false },
                },
              },
            }),
        },
      ],
    ];

    this.state = {
      data,
    };
    this.opacity = new Animated.Value(0);
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.authenticated !== nextProps.authenticated) {
      this.logoutCompletion();
    }
  }

  logoutCompletion() {
    Animated.timing(this.opacity, {
      toValue: 1,
      userNativeDriver: true,
    }).start(() => {
      Navigation.setDefaultOptions({
        topBar: {
          visible: false,
        },
        layout: {
          backgroundColor: Colors.charcoal,
        },
      });
      return Navigation.setRoot({
        root: {
          stack: {
            id: Routes.LaunchScreen,
            children: [
              {
                component: {
                  name: Routes.LaunchScreen,
                },
              },
            ],
          },
        },
      }).then(() => {
        setTimeout(async () => {
          await Intercom.logout();
          this.props.dispatch(userLogout());
        }, APP_UNMOUNT_TIMEOUT);
      });
    });
  }

  render() {
    return (
      <View style={styles.wrapper}>
        <Animated.View
          style={[
            styles.absoluteContainer,
            {
              zIndex: this.props.authenticated ? 0 : 2,
              backgroundColor: Colors.charcoal,
              opacity: this.opacity,
            },
          ]}
        />
        <Animated.View style={styles.componentsContainer}>
          <SettingsNavBar
            headerText="Settings"
            componentId={this.props.componentId}
          />
          <SettingsList
            headers={HEADERS}
            data={this.state.data}
            showLogoutButton
          />
        </Animated.View>
      </View>
    );
  }
}

SettingsScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  authenticated: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  authenticated: state.core.authenticated,
});

export default connect(
  mapStateToProps,
  null,
)(SettingsScreen);
