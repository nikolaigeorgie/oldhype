import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Colors, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    top: ifIphoneX(10) || 0,
  },
  mainContainer: {
    flex: 1,
    marginBottom: Scaled.screen.height * 0.059,
    ...ifIphoneX({
      marginBottom: 0,
    }),
  },
  headerTextContainer: {
    flex: 1.3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInnerTextContainer: {
    paddingTop: Scaled.screen.height * 0.11,
  },
  text: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h8,
    textAlign: 'center',
    fontWeight: '300',
    top: Scaled.screen.width * 0.01,
  },
  mainContentContainer: {
    flex: 1.9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitsHeader: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h11,
    marginBottom: Scaled.screen.height * 0.0122315,
  },
  digitAndHeaderContainer: {
    flex: 1.1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  innerDigitsContainer: {
    flex: 1,
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 0.6,
    alignItems: 'flex-start',
  },
  digitContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: Scaled.screen.height * 0.06157,
    alignItems: 'center',
  },
  nextButton: {
    marginBottom:
      ifIphoneX(Scaled.screen.height * 0.02463) || Scaled.screen.width * 0.001,
  },
  nextButtonText: {
    fontFamily: Fonts.type.heavy,
    color: 'rgba(0, 0, 0, 0.2)',
    fontSize: Scaled.fontSize.h9,
  },
  nextButtonTextActive: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
  },
});
