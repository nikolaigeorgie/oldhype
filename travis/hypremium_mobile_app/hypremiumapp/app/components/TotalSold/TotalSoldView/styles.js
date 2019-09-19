import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  graph: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
  },
  soldText: {
    marginLeft: Scaled.screen.width * 0.03,
    marginTop: 2,
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.heavy,
    color: '#4A4A4A',
  },
});
