import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 0.05,
    justifyContent: 'center',
    bottom: Scaled.screen.height * 0.02,
  },
  animation: {
    height: '100%',
    alignItems: 'center',
    alignSelf: 'center',
  },
  dotsContainer: {
    height: '70%',
    width: '100%',
  },
});
