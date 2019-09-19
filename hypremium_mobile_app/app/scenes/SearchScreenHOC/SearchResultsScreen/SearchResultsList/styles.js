import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  manualProductButton: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: Scaled.screen.height * 0.01,
    paddingBottom: Scaled.screen.height * 0.02,
  },
  countView: {
    flexDirection: 'column',
  },
  countHeaderText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h5,
  },
  countText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
  textRow: {
    paddingTop: Scaled.screen.width * 0.025,
    paddingHorizontal: Scaled.screen.width * 0.06,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  manualListingText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    textAlign: 'right',
  },
  wrapper: { flex: 1, top: Scaled.screen.height * 0.17 },
  orderLabel: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
    color: Colors.white,
    marginLeft: '5%',
    marginVertical: Scaled.screen.width / 30,
  },
  transactionsContainer: {
    flex: 3,
    backgroundColor: Colors.HDarkestGray,
    paddingTop: Scaled.screen.width * 0.03,
    width: '100%',
  },
  noTransactionsContainer: {
    marginTop: Scaled.screen.width / 8,
  },
  noTransactionText: {
    alignSelf: 'center',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.white,
  },
  animationContainer: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Scaled.screen.width / 15,
  },
  loaderContainer: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    height: Scaled.screen.width * 0.1,
  },
});
