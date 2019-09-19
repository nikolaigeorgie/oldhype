import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Colors, Scaled } from '../../../../../themes/index';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
  },
  footer: {
    flex: 1,
    marginTop: Scaled.screen.width * 0.05,
    width: '100%',
  },
  backArrowIcon: {
    position: 'absolute',
    top: 0,
    left: 20,
    width: 25,
    height: 25,
  },
  titleStyle: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h7,
  },
  doneButtonText: {
    fontSize: Scaled.fontSize.h12,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
  doneButtonStyle: {
    position: 'absolute',
    bottom: ifIphoneX(35) || Scaled.screen.width * 0.1,
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
  errorTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: Scaled.screen.width * 0.2,
    marginHorizontal: Scaled.screen.width * 0.1,
  },
  errorText: {
    color: Colors.brightRed,
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.base,
  },
});
