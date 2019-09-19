import { StyleSheet } from 'react-native';
import {
  Colors,
  Fonts,
  ApplicationStyles,
  Scaled,
} from '../../../../../themes/index';

const CARD_WIDTH = Scaled.screen.width / 2.3;
const CARD_HEIGHT = CARD_WIDTH * 1.35;

export default StyleSheet.create({
  mainContainer: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    marginHorizontal: CARD_WIDTH / 20,
    top: Scaled.screen.width * 0.01,
  },
  imageShadowContainer: {
    height: CARD_HEIGHT * 0.9,
    width: CARD_WIDTH,
    ...ApplicationStyles.bottomLightShadow,
    paddingBottom: Scaled.screen.width * 0.04,
    flex: 5,
  },
  imageContainer: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: CARD_WIDTH * 0.04,
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  textContainer: {
    flex: 1.4,
    justifyContent: 'space-between',
    paddingLeft: 3,
  },
  categoryText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
  },
  totalNewListingsText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
});
