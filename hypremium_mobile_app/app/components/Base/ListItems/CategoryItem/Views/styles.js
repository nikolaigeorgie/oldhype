import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

const CARD_WIDTH = Scaled.screen.width / 2.3;
const CARD_HEIGHT = CARD_WIDTH * 1.35;

export default StyleSheet.create({
  mainContainer: {
    height: CARD_HEIGHT / 1.5,
    width: CARD_WIDTH,
    justifyContent: 'center',
    marginHorizontal: CARD_WIDTH / 20,
  },
  mainContainerV2: {
    height: CARD_HEIGHT / 6,
    width: CARD_WIDTH / 1.9,
    marginTop: Scaled.screen.width * 0.02,
    marginHorizontal: CARD_WIDTH / 20,
    top: Scaled.screen.width * 0.01,
  },
  imageShadowContainer: {
    paddingBottom: Scaled.screen.width * 0.04,
    flex: 5,
  },
  categoryViewLabel: {
    position: 'absolute',
    height: CARD_HEIGHT / 5.5,
    width: CARD_WIDTH / 1.9,
  },
  categoryLabel: {
    color: 'white',
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.heavy,
  },
  flexContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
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
