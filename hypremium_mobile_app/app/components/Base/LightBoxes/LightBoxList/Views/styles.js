import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Scaled from '../../../../../themes/Scaled';

const { height } = Scaled.screen;

export default StyleSheet.create({
  dotsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    position: 'absolute',
    bottom: ifIphoneX(height * 0.29, height * 0.34),
  },
  scrollStyle: {
    alignSelf: 'center',
  },
  contentContainerStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    borderRadius: Scaled.screen.width * 0.01,
    height: Scaled.screen.width * 0.02,
    width: Scaled.screen.width * 0.02,
    margin: Scaled.screen.width * 0.01,
  },
  checkoutHeightContainer: {
    height: Scaled.screen.height * 0.25,
  },
});
