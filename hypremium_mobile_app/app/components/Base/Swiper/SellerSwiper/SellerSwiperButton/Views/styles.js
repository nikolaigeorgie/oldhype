import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  buttonContainer: {
    position: 'absolute',
    height: Scaled.screen.height / 18,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    justifyContent: 'center',
    height: '100%',
    width: '70%',
    borderRadius: 7,
  },
  buttonText: {
    textAlign: 'center',
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
    color: Colors.white,
  },
});
