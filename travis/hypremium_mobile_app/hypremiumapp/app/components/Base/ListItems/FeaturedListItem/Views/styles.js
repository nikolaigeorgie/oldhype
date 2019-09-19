import { StyleSheet } from 'react-native';
import { Scaled, ApplicationStyles, Colors } from '../../../../../themes';
import Fonts from '../../../../../themes/Fonts';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  shadowContainer: {
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    width: CARD_WIDTH,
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
  },
  titleText: {
    color: Colors.white,
    left: Scaled.screen.width * 0.05,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
    width: Scaled.screen.width * 0.5,
    lineHeight: Scaled.screen.width * 0.08,
    bottom: Scaled.screen.width * 0.04,
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
