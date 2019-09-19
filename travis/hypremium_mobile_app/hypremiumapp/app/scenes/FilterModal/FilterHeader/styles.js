import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  text: {
    color: Colors.black,
    marginVertical: 20,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
    top: Scaled.screen.width / 70,
    right: Scaled.screen.width / 25,
  },
});
