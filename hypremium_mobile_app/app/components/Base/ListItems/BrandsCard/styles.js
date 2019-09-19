import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

const CARD_DIAMETER = Scaled.screen.width / 6;

export default StyleSheet.create({
  cardContainer: {
    flex: 1,
    marginRight: 20,
    marginTop: Scaled.screen.height * 0.0045,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    height: CARD_DIAMETER,
    width: CARD_DIAMETER,
    borderRadius: CARD_DIAMETER / 2,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandImage: {
    height: '100%',
    width: '100%',
  },
  text: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    marginTop: Scaled.screen.width * 0.03,
    maxWidth: CARD_DIAMETER + 500,
  },
});
