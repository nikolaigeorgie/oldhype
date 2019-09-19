import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  disclaimerTextWrapper: {
    width: Scaled.screen.width * 0.7,
  },
  disclaimerFlexView: { flexDirection: 'row', alignSelf: 'center' },
  pageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageAnimationContainer: {
    flex: 13,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  pageTextContainer: {
    flex: 7,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 50,
  },
  pageHeader: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h6,
    color: Colors.white,
  },
  pageBody: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    textAlign: 'center',
    lineHeight: 20,
  },
  pageDisclaimerContainer: {
    flex: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageDisclaimer: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
    textAlign: 'center',
  },
  underline: {
    textDecorationLine: 'underline',
  },
  spacer: {
    flex: 5,
  },
});
