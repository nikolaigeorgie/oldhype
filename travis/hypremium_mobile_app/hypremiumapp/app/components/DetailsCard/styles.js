import { Dimensions, StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Colors, Scaled } from '../../themes';

const { height, width } = Dimensions.get('window');

export default StyleSheet.create({
  // card styles
  detailsCardContainer: {
    borderRadius: 10,
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    alignItems: 'center',
    justifyContent: 'center',
  },
  productContainer: {
    width: ifIphoneX(width * 0.74) || width * 0.69,
    height: height * 0.34,
    backgroundColor: Colors.white,
    padding: width * 0.031,
    paddingBottom: 12,
    marginTop: 0,
    borderRadius: 15,
    shadowColor: '#bbb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    zIndex: 1,
  },
  productInfoContainer: {
    width: ifIphoneX(width * 0.68) || width * 0.66,
    height: width * 0.17,
    marginTop: -10,
    shadowColor: '#bbb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    backgroundColor: Colors.white,
    zIndex: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.055,
    paddingTop: width * 0.03,
    borderBottomLeftRadius: width * 0.032,
    borderBottomRightRadius: width * 0.032,
  },
  mainImageContainer: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainCardTextContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsImage: {
    height: '95%',
    width: '95%',
    alignSelf: 'center',
  },
  productNameText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    width: '90%',
  },
  productSize: {
    fontSize: Scaled.fontSize.h10,
    textAlign: 'left',
    fontFamily: Fonts.type.medium,
  },

  price: {
    fontSize: Scaled.fontSize.h7,
    fontFamily: Fonts.type.black,
    textAlign: 'center',
  },
  offerProductTitle: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
    width: '100%',
  },
  offerSizeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerSizeText: {
    fontFamily: Fonts.type.medium,
    bottom: '2%',
    color: '#4A4A4A',
    fontSize: Scaled.fontSize.h10,
  },
  offerPriceContainer: {
    textAlign: 'center',
    width: '100%',
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.medium,
  },
  offerPrice: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
  },
  listingPriceSizeContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    marginHorizontal: '4%',
    width: '100%',
  },
  orderLabelText: {
    color: Colors.charcoal,
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h11,
    top: 5,
  },
  orderText: {
    fontFamily: Fonts.type.bold,
    color: Colors.charcoal,
  },
});
