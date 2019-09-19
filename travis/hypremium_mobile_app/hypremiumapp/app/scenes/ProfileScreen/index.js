import React, { Component } from 'react';
import { View, Text, LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import NewProfileButton from './NewProfileButton';
import CustomNavBar from '../../components/Base/NavBars/CustomNavBar';
import Avatar from '../../components/Avatar';
import PaymentDashboardButton from '../../components/PaymentDashboardButton';
import styles from './styles';
import SettingsButton from './SettingsButton';
import { trackScreenView } from '../../lib/GoogleAnalytics';

const ordersPressed = () => NavigationActions.profileOrders();
const favoritesPressed = () => NavigationActions.profileFavorites();
const offersPressed = () => NavigationActions.profileOffersScreen();

class ProfileScreen extends Component {
  constructor(props) {
    super(props);

    this.paymentDashboardButtonPressed = this.paymentDashboardButtonPressed.bind(
      this,
    );
    this.listingsButtonPressed = this.listingsButtonPressed.bind(this);
    this.funnelSellerScreen = this.funnelSellerScreen.bind(this);
  }

  componentDidMount() {
    trackScreenView('profileScreen');
    LayoutAnimation.configureNext(null);
  }

  funnelSellerScreen(screen) {
    if (this.props.sellerStatus === 'rejected') {
      return NavigationActions.sellerRejected();
    }
    return NavigationActions.sellerOnBoardingScreen({
      sellerStatus: this.props.sellerStatus,
      screen,
    });
  }

  paymentDashboardButtonPressed() {
    if (this.props.sellerStatus === 'approved') {
      return NavigationActions.paymentDashboard();
    }
    return this.funnelSellerScreen('paymentdashboard');
  }

  listingsButtonPressed() {
    if (this.props.sellerStatus === 'approved') {
      return NavigationActions.profileListings();
    }
    return this.funnelSellerScreen('listing');
  }

  render() {
    return (
      <View style={styles.containerView}>
        <CustomNavBar
          title="PROFILE"
          rightButton={
            <SettingsButton onPress={NavigationActions.settingsScreen} />
          }
          onPressRight={NavigationActions.settingsScreen}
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
          title="Payment Dashboard"
          isGreen={this.props.sellerStatus === 'approved'}
        />

        <View style={styles.profileMain}>
          <View style={styles.rowOfTwoButtons}>
            <NewProfileButton onPress={ordersPressed} text="Orders" />
            <NewProfileButton
              onPress={this.listingsButtonPressed}
              text="Listings"
            />
          </View>
          <View style={styles.rowOfTwoButtons}>
            <NewProfileButton onPress={offersPressed} text="Offers" />
            <NewProfileButton onPress={favoritesPressed} text="Favorites" />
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
};

ProfileScreen.defaultProps = {
  username: '',
  avatar: '',
};

const mapStateToProps = state => ({
  avatar: state.user.data.avatar,
  username: state.user.data.username,
  sellerStatus: state.user.sellerProfile.state,
  email: state.user.data.email,
});

export default connect(
  mapStateToProps,
  null,
)(ProfileScreen);
