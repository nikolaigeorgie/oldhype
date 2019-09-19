import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  couponText: {
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: Fonts.type.medium,
    color: '#9B9B9B',
    fontSize: Scaled.fontSize.h10,
  },
  couponButton: {
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
});
