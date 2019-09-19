import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.05,
    marginVertical: 8,
    ...ApplicationStyles.mediumShadow,
    elevation: 1,
    borderRadius: 15,
    height: Scaled.screen.width * 0.15,
  },
  leftSide: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: Scaled.screen.width * 0.02,
  },
  rightSide: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  transactionTypeText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
  },
  transactionAmountText: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h10,
  },
  transactionDate: {
    fontFamily: Fonts.type.medium,
    fontWeight: '300',
    letterSpacing: 0.5,
    fontSize: Scaled.fontSize.h12,
    paddingLeft: 1,
  },
});
