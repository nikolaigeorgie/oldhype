import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

const CARD_WIDTH = Scaled.screen.width / 2.5;
const CARD_HEIGHT = CARD_WIDTH * 1.6;

export default StyleSheet.create({
  mainContainer: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    marginHorizontal: CARD_WIDTH / 10,
  },
  imageContainer: {
    flex: 4,
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  textContainer: {
    flex: 1.8,
    paddingLeft: 3,
    justifyContent: 'space-between',
  },
  titleText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  categoryText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
  pricesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceText: {
    marginRight: 10,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    color: Colors.green,
  },
  oldPriceText: {
    textDecorationLine: 'line-through',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HLighterGray,
  },
});
