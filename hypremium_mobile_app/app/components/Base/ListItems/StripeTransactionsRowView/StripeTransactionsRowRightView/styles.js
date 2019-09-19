import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightSide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  transactionAmountText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
    color: Colors.white,
  },
  sellerPenalizedBlurb: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
    color: Colors.red,
    marginTop: 5,
  },
  sellerPenalizedText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
    color: Colors.red,
  },
  pointsBlurb: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h13,
    color: Colors.green,
    marginTop: 5,
  },
});
