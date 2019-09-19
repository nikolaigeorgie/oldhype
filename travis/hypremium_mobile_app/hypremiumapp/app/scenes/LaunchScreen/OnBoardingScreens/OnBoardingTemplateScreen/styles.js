import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    marginBottom:
      ifIphoneX(Scaled.screen.height * 0.0123152) ||
      Scaled.screen.height * 0.0123152 * 3,
  },
  headerContainer: {
    flex: 2,
    marginTop: Scaled.screen.height * 0.11,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  subHeader: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    flex: 1,
    bottom: Scaled.screen.height * 0.03695,
    position: 'absolute',
  },
  logo: {
    fontFamily: Fonts.type.helvetica,
    fontSize: Scaled.fontSize.h3,
    fontWeight: '500',
    letterSpacing: -0.5,
  },
  logoContainer: {
    marginTop: 100,
  },
  mainView: {
    flex: 12.9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flex: 1,
    bottom: ifIphoneX(Scaled.screen.height * 0.04) || 0,
    alignItems: 'center',
  },
  skipTouchable: {
    justifyContent: 'flex-end',
    right: Scaled.screen.width * 0.1,
    bottom: ifIphoneX(0) || Scaled.screen.width * 0.03,
  },
  skipText: {
    fontFamily: Fonts.type.base,
    fontWeight: '300',
    fontSize: Scaled.fontSize.h10,
  },
  containerPadding: { height: 20 },
});
