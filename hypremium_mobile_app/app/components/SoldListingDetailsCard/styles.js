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
    paddingHorizontal: width * 0.031,
    borderRadius: 15,
    shadowColor: '#bbb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    zIndex: 1,
  },
  mainImageContainer: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsImage: {
    height: '95%',
    width: '95%',
    alignSelf: 'center',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  orderTextContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderLabelText: {
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  orderText: {
    fontFamily: Fonts.type.bold,
    color: Colors.HDarkGray,
  },
  viewShippingButton: {
    borderWidth: 1,
    width: '70%',
    borderRadius: Scaled.screen.width / 10,
    paddingVertical: Scaled.screen.width / 50,
  },
  shippingLabelButtonText: {
    alignSelf: 'center',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    letterSpacing: 0.5,
  },
  // bottom info view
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
  listingPriceSizeContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    marginHorizontal: '4%',
    width: '100%',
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
});
