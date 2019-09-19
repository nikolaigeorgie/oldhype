import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  payoutAmountContainer: {
    height: '30%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  payoutText: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    letterSpacing: 0.04,
    height: '100%',
    top: -2,
  },
  payoutAmountText: {
    fontSize: Scaled.fontSize.h10,
    color: '#03CB65',
    fontFamily: Fonts.type.black,
    letterSpacing: -0.45,
    height: '100%',
    top: -2,
  },
});
