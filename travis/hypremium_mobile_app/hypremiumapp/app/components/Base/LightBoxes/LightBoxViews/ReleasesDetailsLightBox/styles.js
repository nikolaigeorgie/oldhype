import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Scaled, Fonts } from '../../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.85;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  absoluteBackgroundContainer: {
    flex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    top: 0,
  },
  container: {
    borderRadius: BORDER_RADIUS,
  },
  footerDetails: {
    alignSelf: 'center',
    bottom: ifIphoneX(40),
    flex: 0.8,
    width: '100%',
  },
  linearGradient: {
    flex: 1,
  },
  navBarTitle: {
    color: 'white',
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
  },
  separator: { flex: 3 },
});
