import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../../../themes/index';

const CONTINUE_BUTTON_HEIGHT = Scaled.screen.width / 8;

export default StyleSheet.create({
  priceConfirmationContainer: {
    height: '100%',
    top: ifIphoneX('46%') || '50%',
  },
  continueButton: {
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: '63%',
    height: CONTINUE_BUTTON_HEIGHT,
    bottom: 0,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  continueText: {
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
  priceErrorContainer: {
    flex: 0.7,
    alignItems: 'center',
  },
  highestOfferPriceText: {
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.type.black,
    position: 'absolute',
  },
  highestOfferLabelText: {
    fontFamily: Fonts.type.medium,
  },
  highestOfferContainer: {
    bottom: '30%',
  },
  errorText: {
    fontFamily: Fonts.type.medium,
    fontSize: 13.5,
    letterSpacing: 0.04,
    color: '#ff0000',
    height: '100%',
  },
});
