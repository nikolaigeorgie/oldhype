import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../../../../../themes/index';

const { width, height } = Scaled.screen;

export default StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  productInfoWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: ifIphoneX(width * 0.76) || width * 0.67,
    height: ifIphoneX(height * 0.34) || height * 0.36,
    backgroundColor: Colors.white,
    borderRadius: width * 0.05,
    shadowColor: '#bbb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: width * 0.05,
    zIndex: 1,
    alignItems: 'center',
  },
  sizeContainer: {
    width: ifIphoneX(width * 0.7) || width * 0.63,
    height: width * 0.14,
    borderBottomLeftRadius: width * 0.05,
    borderBottomRightRadius: width * 0.05,
    shadowColor: '#bbb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: width * 0.05,
    backgroundColor: Colors.white,
    zIndex: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.05,
  },
  productNameText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
    top: width * 0.03,
    width: '80%',
  },
  highestOfferContainer: {
    width: '100%',
    marginTop: width * 0.01,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  highestOfferLabel: {
    fontFamily: Fonts.type.medium,
    alignSelf: 'center',
    paddingLeft: Scaled.screen.width * 0.02,
    fontSize: Scaled.fontSize.h9,
  },
  highestOfferPrice: {
    fontFamily: Fonts.type.black,
  },
  // ORDER CONFIRMED
  orderConfirmedDetails: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: width * 0.02,
  },
  totalPriceLabel: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
  },
  sizeLabel: {
    fontFamily: Fonts.type.medium,
  },
  priceConfirmationSize: {
    color: '#4A4A4A',
    fontFamily: Fonts.type.medium,
    marginBottom: width * 0.03,
    fontSize: Scaled.fontSize.h11,
  },
});
