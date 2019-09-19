import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes/index';

const { height } = Scaled.screen;
const buttonHeight = height > 600 ? 30 : 20;

export default StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
  },
  highestOfferContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highestOfferText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: '#3B3B3B',
    letterSpacing: -0.16,
  },
  highestOfferPrice: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h10,
    color: '#03CB65',
  },
  sellNowButtonContainer: {
    width: '37%',
    marginTop: 5,
  },
  sellNowButton: {
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 3,
    height: buttonHeight,
    borderWidth: 1.2,
    borderRadius: 6,
  },
  sellNowText: {
    textAlign: 'center',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    letterSpacing: 1.2,
  },
});
