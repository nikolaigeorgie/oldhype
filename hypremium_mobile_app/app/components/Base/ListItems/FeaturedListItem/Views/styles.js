import { StyleSheet } from 'react-native';
import { Scaled, ApplicationStyles, Colors } from '../../../../../themes';
import Fonts from '../../../../../themes/Fonts';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  shadowContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: Scaled.screen.width,
    height: CARD_HEIGHT,
    ...ApplicationStyles.bottomLightShadow,
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  backgroundImageTitleView: {
    position: 'absolute',
    bottom: Scaled.screen.width * 0.01,
    left: Scaled.screen.width * 0.18,
  },
  titleText: {
    color: Colors.white,
    fontFamily: Fonts.type.black,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 3,
    fontSize: Scaled.fontSize.h8,
    width: Scaled.screen.width * 0.43,
    lineHeight: Scaled.screen.width * 0.08,
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
