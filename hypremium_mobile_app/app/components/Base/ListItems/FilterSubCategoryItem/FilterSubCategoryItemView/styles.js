import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes';

export default StyleSheet.create({
  textContainer: {
    paddingVertical: Scaled.screen.width / 50,
    paddingLeft: Scaled.screen.width / 50,
  },
  selectedText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    color: Colors.black,
  },
  unselectedText: {
    fontFamily: Fonts.type.roman,
    fontSize: Scaled.fontSize.h9,
    color: Colors.HLighterGray,
  },
});
