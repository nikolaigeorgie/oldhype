import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

const width = Scaled.screen.width * 0.04;
const height = Scaled.screen.width * 0.04;

export default StyleSheet.create({
  image: {
    width,
    height,
    marginRight: 5,
  },
  header: {
    textAlign: 'center',
    fontFamily: Fonts.type.medium,
    alignSelf: 'center',
    fontSize: Scaled.fontSize.h12,
    bottom: Scaled.screen.width * 0.02,
  },
  text: {
    fontFamily: Fonts.type.heavy,
  },
  button: {
    flexDirection: 'row',
    marginHorizontal: '2%',
    borderRadius: Scaled.screen.height * 0.0184,
    height: Scaled.screen.height * 0.0369,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
