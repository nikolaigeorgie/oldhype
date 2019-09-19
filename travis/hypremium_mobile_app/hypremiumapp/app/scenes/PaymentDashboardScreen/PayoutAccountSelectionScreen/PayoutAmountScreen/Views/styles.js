import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

const { height } = Scaled.screen;
const spacerFlexValue = height < 600 ? 1 : 4;

export default StyleSheet.create({
  outerContainer: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  amountContainer: {
    flex: 5,
  },
  // Spacer
  spacer: {
    flex: spacerFlexValue,
  },
  // Fees
  feesContainer: {
    flex: 4,
    paddingHorizontal: Scaled.screen.width * 0.06,
    paddingVertical: Scaled.screen.width * 0.01,
    justifyContent: 'center',
  },
  titleStyle: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
    letterSpacing: 2.4,
    justifyContent: 'center',
  },
});
