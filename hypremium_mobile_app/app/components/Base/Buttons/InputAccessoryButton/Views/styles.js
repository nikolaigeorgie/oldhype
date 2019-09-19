import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    width: Scaled.screen.width,
    backgroundColor: Colors.black,
  },
  text: {
    fontFamily: Fonts.type.heavy,
    color: Colors.white,
    fontSize: Scaled.fontSize.h10,
  },
  innerButton: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
