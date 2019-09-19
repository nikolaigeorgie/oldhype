import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../themes/index';

export default StyleSheet.create({
  buttonContainer: {
    backgroundColor: 'white',
    height: Scaled.screen.width * 0.09,
    justifyContent: 'center',
    width: Scaled.screen.width * 0.23,
    alignItems: 'center',
    marginHorizontal: '3%',
    borderRadius: 15,
  },
  text: {
    fontSize: Scaled.fontSize.h11,
    color: Colors.fallout,
    fontFamily: Fonts.type.black,
  },
  textDisabled: {
    fontSize: Scaled.fontSize.h11,
    color: 'rgba(0, 0, 0, 0.3)',
    fontFamily: Fonts.type.black,
  },
});
