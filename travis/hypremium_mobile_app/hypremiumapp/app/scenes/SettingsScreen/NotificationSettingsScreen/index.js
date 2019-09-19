import React, { Component } from 'react';
import { View } from 'react-native';
import styles from './styles';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import SettingsList from '../../../components/Base/Lists/SettingsList';
import Images from '../../../themes/Images';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';

const DATA = {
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
        isActive: true,
      },
      {
        title: 'Order Status Change',
        id: 2,
        isActive: false,
      },
      {
        title: 'Edit Profile',
        id: 3,
        isActive: true,
      },
      {
        title: 'Edit Profile',
        id: 4,
        isActive: false,
      },
    ],
    [
      {
        title: 'Edit Profile',
        id: 5,
        isActive: false,
      },
      {
        title: 'Edit Profile',
        id: 6,
        isActive: true,
      },
      {
        title: 'Edit Profile',
        id: 7,
        isActive: false,
      },
    ],
  ],
};

class NotificationSettingsScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      notificationList: DATA,
    };

    this.handleOnPress = this.handleOnPress.bind(this);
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
        <SettingsNavBar headerText="Notifications" />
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

NotificationSettingsScreen.propTypes = {};

export default NotificationSettingsScreen;
