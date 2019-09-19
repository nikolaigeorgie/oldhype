import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Scaled.screen.width / 10,
    width: '80%',
    alignSelf: 'center',
  },
  blurbContainer: {
    height: Scaled.screen.width / 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonBlurb: {
    fontFamily: Fonts.type.light,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h12,
  },
  emptySpaceView: {
    height: Scaled.screen.width / 20,
  },
  disabledColor: {
    color: Colors.HMediumGray,
  },
});
