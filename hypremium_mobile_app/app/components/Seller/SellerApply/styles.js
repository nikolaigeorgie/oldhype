import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    width: Scaled.screen.width,
  },
  centerNoContent: {
    flex: 6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  textContainer: {
    flex: 0.5,
    paddingTop: 10,
    bottom: '15%',
  },
  noContentText: {
    textAlign: 'center',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Scaled.navBarOffset,
  },
});
