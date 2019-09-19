import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../../themes/index';

export default StyleSheet.create({
  wrapper: { flex: 1.5 },
  container: { flex: 1 },
  animatedContainer: {
    opacity: 0,
    flex: 1,
  },
  detailContainer: {
    flex: 1,
    zIndex: 1,
    justifyContent: 'center',
    shadowColor: 'black',
  },
  productNameContainer: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productName: {
    paddingHorizontal: 20,
    fontSize: Scaled.fontSize.h4,
    color: Colors.fallout,
    fontFamily: Fonts.type.heavy,
    width: '100%',
    height: '100%',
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
  priceContainer: {
    height: '100%',
    width: Scaled.screen.width * 0.31,
    alignItems: 'center',
    borderColor: Colors.green,
    borderWidth: 1,
    borderRadius: 10,
    justifyContent: 'center',
  },
  priceText: {
    color: Colors.fallout,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  soldOutText: {
    fontSize: Scaled.fontSize.h11,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  bottomDetailsContainer: { flex: 3, top: '5%' },
});
