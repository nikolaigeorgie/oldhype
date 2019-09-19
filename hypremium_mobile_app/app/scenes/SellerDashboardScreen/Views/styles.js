import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.HDarkestGray,
    paddingTop: Scaled.settingsNavBarHeight.height,
  },
  topRightWalletImage: {
    height: 25,
    width: 25,
    right: -10,
  },
});
