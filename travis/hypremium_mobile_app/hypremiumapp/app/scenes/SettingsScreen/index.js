import React, { PureComponent } from 'react';
import { View } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import styles from './styles';
import SettingsNavBar from '../../components/Base/NavBars/SettingsNavBar';
import SettingsList from '../../components/Base/Lists/SettingsList';
import Images from '../../themes/Images';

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

const DATA = [
  [
    {
      title: 'Edit Profile',
      action: () => NavigationActions.editProfileScreen(),
    },
    {
      title: 'Payment Method',
      action: () => NavigationActions.paymentSettingsScreen(),
    },
    {
      title: 'Notifications',
      action: () => NavigationActions.notificationSettingsScreen(),
    },
    { title: 'My Sizes', action: () => NavigationActions.mySizesScreen() },
    { title: 'My Brands', action: () => NavigationActions.myBrandsScreen() },
    {
      title: 'My Addresses',
      action: () => NavigationActions.myAddressesScreen(),
    },
  ],
  [
    { title: 'Contact Us', action: () => NavigationActions.contactScreen() },
    { title: 'FAQ', action: () => NavigationActions.faqScreen() },
    {
      title: 'Terms of Service',
      action: () => NavigationActions.termsOfServiceScreen(),
    },
    {
      title: 'Privacy Policy',
      action: () => NavigationActions.privacyPolicyScreen(),
    },
  ],
];

class SettingsScreen extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar headerText="Settings" />
        <SettingsList headers={HEADERS} data={DATA} showLogoutButton />
      </View>
    );
  }
}

export default SettingsScreen;
