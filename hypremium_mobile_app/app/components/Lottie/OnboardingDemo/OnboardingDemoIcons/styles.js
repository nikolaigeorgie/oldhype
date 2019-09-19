import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    top: ifIphoneX('17%') || '8%',
    justifyContent: 'center',
    position: 'absolute',
    alignSelf: 'center',
  },
  animation: {
    height: Scaled.screen.height * 0.42,
    width: Scaled.screen.width,
    alignSelf: 'center',
  },
});
