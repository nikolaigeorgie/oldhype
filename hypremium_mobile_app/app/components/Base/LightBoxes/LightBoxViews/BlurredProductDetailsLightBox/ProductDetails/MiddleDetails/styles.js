import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../../themes/index';
import ApplicationStyles from '../../../../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  wrapper: { flex: 1.5 },
  container: { height: '80%', justifyContent: 'flex-end', width: '100%' },
  animatedContainer: {
    opacity: 1,
    flex: 1,
  },
  productNameContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: Scaled.screen.width * 0.05,
    backgroundColor: Colors.white,
    height: '70%',
  },

  shadowContainer: {
    ...ApplicationStyles.topBorderShadow,
  },
  lowestPrice: {
    fontSize: Scaled.fontSize.h5,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.black,
    width: '30%',
    textAlign: 'right',
  },
  linearGradient: {
    height: '100%',
    width: '100%',
  },
  soldOutText: {
    fontSize: Scaled.fontSize.h8,
    color: Colors.HMediumGray,
  },
  bottomDetails: {
    flexDirection: 'row',
    width: Scaled.screen.width,
    height: '100%',
    bottom: Scaled.screen.width * 0.02,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Scaled.screen.width * 0.05,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.05,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '55%',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
  },
  brandName: {
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.heavy,
    color: Colors.HDarkGray,
    paddingLeft: '6%',
    top: 1,
  },
});
