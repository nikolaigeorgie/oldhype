import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    marginBottom: Scaled.screen.height * 0.059,
    ...ifIphoneX({
      marginBottom: 0,
    }),
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneNumberContainer: {
    alignItems: 'center',
    flex: 0.6,
  },
  subHeaderContainer: {
    flexDirection: 'row',
    marginBottom: Scaled.screen.height * 0.0369458,
    alignItems: 'center',
    top: Scaled.screen.width * 0.05,
    justifyContent: 'center',
  },
  blurbContainer: {
    alignItems: 'center',
    width: '100%',
    top: Scaled.screen.width * 0.05,
  },
  text: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h8,
    fontWeight: '300',
    marginBottom: Scaled.screen.height * 0.006157635,
    textAlign: 'center',
  },
  textLogo: {
    fontFamily: Fonts.type.helvetica,
    fontWeight: '700',
    fontSize: Scaled.fontSize.h8,
    letterSpacing: -0.5,
  },
  mainContentContainer: {
    flex: 1.3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: {
    marginBottom: Scaled.screen.height * 0.01,
  },
  nextButtonText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
  },
});
