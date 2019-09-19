import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes/index';

const CARD_WIDTH = Scaled.screen.width / 2.5;
const CARD_HEIGHT = CARD_WIDTH * 1.2;

export default StyleSheet.create({
  mainContainer: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    marginHorizontal: CARD_WIDTH / 10,
  },
  imageContainer: {
    flex: 4,
    alignItems: 'center',
    marginBottom: 10,
  },
  textContainer: {
    flex: 1.25,
    paddingLeft: 3,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  priceText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
  },
  priceContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upArrow: {
    height: Scaled.screen.width * 0.012,
    width: Scaled.screen.width * 0.022,
    transform: [{ rotate: '180deg' }],
    marginRight: 5,
  },
});
