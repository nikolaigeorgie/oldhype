import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../themes/index';
import Scaled from '../../../../themes/Scaled';

export default StyleSheet.create({
  mainContainer: {
    marginHorizontal: Scaled.screen.width / 15,
    flex: 1,
  },
  inputText: {
    fontFamily: Fonts.type.system,
    fontSize: Scaled.fontSize.h9,
    color: Colors.black,
    letterSpacing: 0.3,
  },
  inputLabel: {
    fontFamily: Fonts.type.medium,
  },
});
