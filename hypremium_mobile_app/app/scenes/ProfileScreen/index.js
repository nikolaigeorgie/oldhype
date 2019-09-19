import React, { Component } from 'react';
import { View, Text, LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import NewProfileButton from './NewProfileButton';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import Avatar from '../../components/Avatar';
import PaymentDashboardButton from '../../components/PaymentDashboardButton';
import styles from './styles';
import SettingsButton from './SettingsButton';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import { Routes } from '../../navigation/NavigationRouter/RouteActions';
import Colors from '../../themes/Colors';
import noInternetHoc from '../../components/NoInternetHOC';

class ProfileScreen extends Component {
  constructor(props) {
    super(props);
    this.paymentDashboardButtonPressed = this.paymentDashboardButtonPressed.bind(
      this,
    );
    this.listingsButtonPressed = this.listingsButtonPressed.bind(this);
    this.funnelSellerScreen = this.funnelSellerScreen.bind(this);
    this.navigateToSettings = this.navigateToSettings.bind(this);
    this.ordersPressed = this.ordersPressed.bind(this);
    this.favoritesPressed = this.favoritesPressed.bind(this);
    this.offersPressed = this.offersPressed.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentDidMount() {
    trackScreenView('profileScreen');
    LayoutAnimation.configureNext(null);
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

  ordersPressed() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ProfileOrders,
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  favoritesPressed() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ProfileFavorites,
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  offersPressed() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ProfileOffersScreen,
        passProps: {
          startOnSentTab: this.props.isSellerApproved === false,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  funnelSellerScreen(screen) {
    if (this.props.sellerStatus === 'rejected') {
      return Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SellerRejected,
          passProps: { isTabView: false },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }

    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.charcoal,
      },
    });

    return Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SellerOnBoardingScreen,
        passProps: {
          sellerStatus: this.props.sellerStatus,
          screen,
          isTabView: false,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  async paymentDashboardButtonPressed() {
    if (!this.props.sellerProfileLoaded) {
      return null;
    }

    if (this.props.sellerStatus === 'approved') {
      return Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SellerDashboardScreen,
          options: {
            bottomTabs: { visible: false },
            layout: {
              backgroundColor: Colors.HDarkestGray,
            },
          },
        },
      });
    }
    return this.funnelSellerScreen('paymentdashboard');
  }

  listingsButtonPressed() {
    if (!this.props.sellerProfileLoaded) {
      return null;
    }

    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
    if (this.props.sellerStatus === 'approved') {
      return Navigation.push(this.props.componentId, {
        component: {
          name: Routes.ProfileListingsScreen,
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }
    return this.funnelSellerScreen('listing');
  }

  navigateToSettings() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SettingsScreen,
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  render() {
    return (
      <View style={styles.containerView}>
        <CustomNavBar
          title="PROFILE"
          rightButton={<SettingsButton onPress={this.navigateToSettings} />}
          onPressRight={this.navigateToSettings}
          isWhite
          titleStyle={styles.titleStyle}
        />
        <View style={styles.profileHeader}>
          <Avatar avatar={this.props.avatar} hasShadow />
          <Text style={styles.username} numberOfLines={1}>
            {this.props.username}
          </Text>
        </View>
        <PaymentDashboardButton
          onPress={this.paymentDashboardButtonPressed}
          title="Seller Dashboard"
          isGreen={this.props.sellerStatus === 'approved'}
        />
        <View style={styles.profileMain}>
          <View style={styles.rowOfTwoButtons}>
            <NewProfileButton onPress={this.ordersPressed} text="Orders" />
            <NewProfileButton
              onPress={this.listingsButtonPressed}
              text="Listings"
            />
          </View>
          <View style={styles.rowOfTwoButtons}>
            <NewProfileButton onPress={this.offersPressed} text="Offers" />
            <NewProfileButton
              onPress={this.favoritesPressed}
              text="Favorites"
            />
          </View>
        </View>
      </View>
    );
  }
}

ProfileScreen.propTypes = {
  sellerStatus: PropTypes.string.isRequired,
  username: PropTypes.string,
  avatar: PropTypes.string,
  componentId: PropTypes.string.isRequired,
  isSellerApproved: PropTypes.bool.isRequired,
  sellerProfileLoaded: PropTypes.bool.isRequired,
};

ProfileScreen.defaultProps = {
  username: '',
  avatar: '',
};

const mapStateToProps = state => ({
  avatar: state.user.data.avatar,
  username: state.user.data.username,
  sellerStatus: state.user.sellerProfile.state,
  sellerProfileLoaded: state.user.sellerProfile.loaded,
  id: state.user.sellerProfile.id,
  email: state.user.data.email,
  currentTabBarItem: state.styles.currentTabBarItem,
  isSellerApproved: state.user.sellerProfile.state === 'approved',
  isConnected: state.network.isConnected,
});

const wrappedProfileScreen = noInternetHoc(ProfileScreen);

export default connect(
  mapStateToProps,
  null,
)(wrappedProfileScreen);
