import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes';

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
    width: Scaled.screen.width,
    height: Scaled.screen.height * 0.2,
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
  // Payout
  payoutView: {
    flexDirection: 'row',
    alignItems: 'baseline',
    alignSelf: 'center',
    marginTop: Scaled.screen.width * 0.03,
  },
  payoutAmountHeader: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.black,
  },
  payoutAmountText: {
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.black,
    color: Colors.green,
  },
  availableAmountText: {
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    alignSelf: 'center',
  },
});
