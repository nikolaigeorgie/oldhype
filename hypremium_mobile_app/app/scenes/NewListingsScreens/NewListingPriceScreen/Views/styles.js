import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  bottomContainer: {
    flex: 7,
  },
  // Spacer
  spacer: {
    flex: 1,
  },
  // Amount
  listingAmountContainer: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  // Price Error
  priceErrorContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  errorText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    letterSpacing: 0.04,
    color: '#ff0000',
    height: '30%',
  },
  // Offers
  offerContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  // Fees
  feesContainer: {
    flex: 2.5,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ovalButtonsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '50%',
    justifyContent: 'space-between',
  },
});
