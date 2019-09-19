import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../../../../themes/index';

const { width } = Scaled.screen;
const formFieldHeight = ifIphoneX(width / 10) || width / 13;
const confirmPurchaseButtonHeight = width / 8;
const confirmPurchaseButtonTop = ifIphoneX('5%') || width / 15;
const orderStatusButtonTop = ifIphoneX('23%') || width * 0.36;

export default StyleSheet.create({
  textFieldButton: {
    position: 'absolute',
    right: width * 0.06,
    top: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fieldButtonText: {
    color: 'grey',
    fontSize: Scaled.fontSize.h12,
    marginRight: 4,
    fontFamily: Fonts.type.heavy,
  },
  plusIcon: {
    fontSize: 18,
    bottom: width * 0.005,
    color: 'grey',
  },
  column: {
    flexDirection: 'column',
  },
  formFieldsHorizontal: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    width,
    paddingHorizontal: width * 0.085,
    marginTop: '4%',
    ...ifIphoneX({
      marginTop: Scaled.screen.width * 0.08,
    }),
    height: formFieldHeight,
  },
  totalText: {
    alignSelf: 'center',
    fontSize: Scaled.fontSize.h6,
    textAlign: 'center',
    fontFamily: Fonts.type.heavy,
    height: '70%',
  },
  shippingIncluded: {
    color: 'gray',
    fontSize: Scaled.fontSize.h11,
    left: Scaled.screen.width * 0.005,
    top: Scaled.screen.width * 0.01,
    fontFamily: Fonts.type.roman,
  },
  price: {
    alignSelf: 'center',
    fontWeight: '500',
    fontSize: Scaled.fontSize.h3,
    fontFamily: Fonts.type.medium,
    height: '100%',
  },
  textStyle: {
    fontSize: 14,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
    textAlign: 'center',
  },
  confirmPurchaseButton: {
    top: confirmPurchaseButtonTop,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: '63%',
    height: confirmPurchaseButtonHeight,
    bottom: 0,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  orderStatusButton: {
    top: orderStatusButtonTop,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: '53%',
    height: confirmPurchaseButtonHeight,
    bottom: 0,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  confirmedOrderContainer: {
    height: '100%',
    top: ifIphoneX('48%') || Scaled.screen.height * 0.5,
  },
});
