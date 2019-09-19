import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    height: Scaled.screen.width * 0.6,
    paddingTop: Scaled.screen.width * 0.06,
  },
  date: {
    color: 'white',
    flex: 1,
    textAlign: 'right',
    right: Scaled.screen.width * 0.07,
    top: Scaled.screen.width * 0.05,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h10,
  },
  title: {
    color: 'white',
    left: Scaled.screen.width * 0.05,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
    width: Scaled.screen.width * 0.5,
    lineHeight: Scaled.screen.width * 0.08,
    bottom: Scaled.screen.width * 0.04,
  },
  linearGradient: {
    flex: 1,
  },
});
