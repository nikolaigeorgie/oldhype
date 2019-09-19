import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  buttonContainer: {
    width: '100%',
  },
  button: {
    justifyContent: 'center',
    backgroundColor: '#03CB65',
  },
  text: {
    textAlign: 'center',
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    color: '#fff',
    letterSpacing: 1,
  },
});
