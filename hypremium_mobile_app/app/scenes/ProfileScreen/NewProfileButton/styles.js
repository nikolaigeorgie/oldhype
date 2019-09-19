import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    margin: 1.5,
    backgroundColor: Colors.darkGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: Colors.white,
    fontSize: Scaled.fontSize.h6,
    fontFamily: Fonts.type.black,
  },
});
