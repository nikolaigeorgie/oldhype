import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width * 0.12,
    borderRadius: 8,
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.type.heavy,
  },
});
