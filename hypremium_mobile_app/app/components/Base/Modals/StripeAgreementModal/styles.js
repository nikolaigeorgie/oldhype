import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  stripeModalWrapper: {
    flex: 1,
  },
  webView: {
    marginTop: Scaled.settingsNavBarHeight.height,
    width: Scaled.screen.width,
  },
});
