import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  flatList: {
    marginTop: Scaled.settingsNavBarHeight.height, // If this margin changes, ensure to change SettingsNavBar height
    paddingBottom: Scaled.settingsNavBarHeight.height * 1.5, // If this margin changes, ensure to change SettingsNavBar height
  },
});
