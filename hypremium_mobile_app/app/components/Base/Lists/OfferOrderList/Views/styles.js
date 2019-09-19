import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

export default StyleSheet.create({
  flatList: {
    marginTop: 20,
    paddingBottom: Scaled.screen.width / 2,
  },
  loaderContainer: {
    marginTop: Scaled.settingsNavBarHeight.height, // If this margin changes, ensure to change SettingsNavBar height
    flex: 0.5,
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '30%',
    alignSelf: 'center',
  },
});
