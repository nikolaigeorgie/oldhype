import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingBottom: Scaled.screen.width * 0.01,
  },
  itemText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h4,
  },
});
