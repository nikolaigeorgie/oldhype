import { Dimensions, StyleSheet } from 'react-native';
import { isIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../themes';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    height: SCREEN_HEIGHT,
  },
  spacer: {
    height: isIphoneX() ? 0 : Scaled.screen.height * 0.05,
  },
});
