import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  barButton: {
    alignSelf: 'center',
  },
  barItemText: {
    fontFamily: Fonts.type.base,
    fontWeight: '500',
    bottom: Scaled.screen.width * 0.01,
    fontSize: Scaled.fontSize.h10,
  },
});
