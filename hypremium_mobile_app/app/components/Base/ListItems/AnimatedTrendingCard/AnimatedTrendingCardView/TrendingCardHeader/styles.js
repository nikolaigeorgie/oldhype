import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../../themes';
import Colors from '../../../../../../themes/Colors';

export default StyleSheet.create({
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginHorizontal: Scaled.screen.height * 0.02,
    marginTop: Scaled.screen.height * 0.015,
    zIndex: 0,
  },
  leftSide: {
    flex: 1,
    height: '77%',
    justifyContent: 'space-between',
  },
  brandImageContainer: {
    height: Scaled.screen.width * 0.15,
    width: Scaled.screen.width * 0.15,
    maxWidth: 45,
    borderRadius: Scaled.screen.width / 2,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 0.25,
  },
  brandImage: {
    height: '100%',
    width: '100%',
  },
  productTitle: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h12,
    width: Scaled.screen.height * 0.26,
    top: Scaled.screen.height * 0.01,
  },
  rightSide: {
    flex: 1,
    height: '40%',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: '7%',
  },
  priceContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastSoldText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: '#4A4A4A',
    letterSpacing: 0.39,
    textAlign: 'center',
  },
  lastSoldPrice: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h10,
    color: '#4A4A4A',
    letterSpacing: 0.29,
    textAlign: 'center',
  },
  soldOut: {
    fontFamily: Fonts.type.book,
    zIndex: 2,
    fontSize: Scaled.fontSize.h10,
  },
});
