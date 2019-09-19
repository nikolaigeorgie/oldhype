import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import connect from 'react-redux/es/connect/connect';
import styles from './styles';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import SettingsList from '../../../components/Base/Lists/SettingsList';
import Images from '../../../themes/Images';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';
import { updateUserSettings } from '../../../redux/User/Settings/actions';

class NotificationSettingsScreen extends Component {
  constructor(props) {
    super(props);

    const SETTINGS = {
      headers: [
        {
          title: 'General',
          image: Images.settingsIcon,
          imageStyles: { height: 25, width: 25, tintColor: '#000' },
        },
        {
          title: 'Email',
          image: Images.mail,
          imageStyles: { height: 25, width: 25 },
        },
      ],
      data: [
        [
          {
            title: 'Push Notifications',
            id: 1,
            isActive: props.pushEnabled,
          },
          {
            title: 'Seller Status Changes',
            id: 2,
            isActive: props.pushSellerStatus,
          },
          {
            title: 'Order Status Changes',
            id: 3,
            isActive: props.pushOrderStatus,
          },
          {
            title: 'Listing Status Changes',
            id: 4,
            isActive: props.pushListingStatus,
          },
          {
            title: 'In-Stock Updates',
            id: 5,
            isActive: props.pushInStockListingStatus,
          },
        ],
        [
          {
            title: 'Seller Status Changes',
            id: 6,
            isActive: props.emailSellerStatus,
          },
          {
            title: 'Order Status Changes',
            id: 7,
            isActive: props.emailOrderStatus,
          },
          {
            title: 'Listing Status Changes',
            id: 8,
            isActive: props.emailListingStatus,
          },
          {
            title: 'Marketing Emails',
            id: 9,
            isActive: props.emailMarketingStatus,
          },
        ],
      ],
    };

    this.state = {
      notificationList: SETTINGS,
    };
    this.handleOnPress = this.handleOnPress.bind(this);
    this.handleOnPressBack = this.handleOnPressBack.bind(this);
  }

  async handleOnPressBack() {
    const { data } = this.state.notificationList;
    const params = {
      id: this.props.id,
      email_order_status: data[1][1].isActive,
      email_seller_status: data[1][0].isActive,
      email_marketing_status: data[1][3].isActive,
      email_listing_status: data[1][2].isActive,
      push_enabled: data[0][0].isActive,
      push_order_status: data[0][2].isActive,
      push_seller_status: data[0][1].isActive,
      push_listing_status: data[0][3].isActive,
      push_in_stock_listing_status: data[0][4].isActive,
    };
    await this.props.dispatch(updateUserSettings(params));
  }

  handleOnPress(id) {
    const currentNotificationList = this.state.notificationList.data.slice();
    const currentHeaders = this.state.notificationList.headers.slice();

    const updatedNotifications = currentNotificationList.map(category =>
      category.map(setting => {
        if (setting.id === id) {
          const updatedSetting = { ...setting };
          updatedSetting.isActive = !setting.isActive;
          if (updatedSetting.isActive) triggerHapticFeedback();
          return updatedSetting;
        }

        return setting;
      }),
    );

    this.setState({
      notificationList: {
        headers: currentHeaders,
        data: updatedNotifications,
      },
    });
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Notifications"
          componentId={this.props.componentId}
          customOnPress={this.handleOnPressBack}
        />
        <SettingsList
          headers={this.state.notificationList.headers}
          data={this.state.notificationList.data}
          isToggleItem
          handleOnPress={this.handleOnPress}
        />
      </View>
    );
  }
}

NotificationSettingsScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  // DO NOT DELETE yet, as we will use this in the future. setup is here.
  // settingsData: PropTypes.arrayOf(
  //   PropTypes.arrayOf(
  //     PropTypes.shape({
  //       title: PropTypes.string.isRequired,
  //       id: PropTypes.number.isRequired,
  //     }).isRequired,
  //   ).isRequired,
  // ).isRequired,
  emailOrderStatus: PropTypes.bool.isRequired,
  emailSellerStatus: PropTypes.bool.isRequired,
  emailListingStatus: PropTypes.bool.isRequired,
  emailMarketingStatus: PropTypes.bool.isRequired,
  pushEnabled: PropTypes.bool.isRequired,
  pushOrderStatus: PropTypes.bool.isRequired,
  pushListingStatus: PropTypes.bool.isRequired,
  pushSellerStatus: PropTypes.bool.isRequired,
  pushInStockListingStatus: PropTypes.bool.isRequired,
};

// TODO at a later point, use settingsData when backend
// updates the user setting/notification logic to use IDs.
const mapStateToProps = state => ({
  settingsData: state.static.snippets.settings.notificationSettings.data,
  id: state.user.settings.id,
  emailSellerStatus: state.user.settings.emailSellerStatus,
  emailOrderStatus: state.user.settings.emailOrderStatus,
  emailListingStatus: state.user.settings.emailListingStatus,
  emailMarketingStatus: state.user.settings.emailMarketingStatus,
  pushEnabled: state.user.settings.pushEnabled,
  pushOrderStatus: state.user.settings.pushOrderStatus,
  pushListingStatus: state.user.settings.pushListingStatus,
  pushSellerStatus: state.user.settings.pushSellerStatus,
  pushInStockListingStatus: state.user.settings.pushInStockListingStatus,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NotificationSettingsScreen);
