import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  image: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  text: {
    fontFamily: Fonts.type.heavy,
  },
  button: {
    flexDirection: 'row',
    marginHorizontal: '2%',
    borderRadius: Scaled.screen.height * 0.0184,
    height: Scaled.screen.height * 0.0369,
    width: Scaled.screen.height * 0.123,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
