import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#222',
  },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222',
    flex: 1.3,
  },
  titleStyle: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.heavy,
    textAlign: 'center',
    letterSpacing: 2.4,
    justifyContent: 'center',
  },
});
