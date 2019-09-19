import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginBottom: 30,
  },
  navBarContainer: {
    marginBottom: 30,
  },
  titleStyle: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.heavy,
    textAlign: 'center',
    letterSpacing: 2.4,
    justifyContent: 'center',
  },
});
