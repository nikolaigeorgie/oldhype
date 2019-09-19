import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  container: { flex: 1 },
  topSpacer: { flex: 2 },
  animatedItemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  greenCheck: {
    width: 90,
    height: 90,
  },
  thankYouText: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h3,
  },
  inquiry: {
    marginTop: 20,
  },
  inquiryText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h7,
    textAlign: 'center',
  },
  bottomSpacer: { flex: 5 },
});
