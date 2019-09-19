import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../../../themes/index';

const BUTTON_TOP = ifIphoneX(0, 20);

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  priceContainer: {
    backgroundColor: Colors.HLightestGray,
    height: Scaled.screen.width * 0.06,
    width: Scaled.screen.width * 0.15,
    right: Scaled.screen.width * 0.07,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    top: Scaled.screen.width * 0.03,
    borderRadius: Scaled.screen.width * 0.01,
  },
  chart: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: Colors.black,
    padding: Scaled.screen.height * 0.05,
  },
  currentPriceLineContainer: {
    position: 'absolute',
    height: '100%',
    justifyContent: 'flex-end',
    zIndex: 5,
  },
  currentPriceLine: {
    backgroundColor: Colors.HLighterGray,
    width: 1,
  },
  currentPriceDotOuterLevel: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.opacity.green2,
    height: 30,
    width: 30,
    borderRadius: 15,
    top: 15,
    right: 14.5,
    zIndex: 6,
  },
  currentPriceDotSecondGreen: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.opacity.green5,
    height: 25,
    width: 25,
    borderRadius: 13,
  },
  currentPriceDotThirdGreen: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.opacity.green16,
    height: 20,
    width: 20,
    borderRadius: 10,
  },
  currentPriceDotInnerLevel: {
    backgroundColor: Colors.white,
    height: 11,
    width: 11,
    borderRadius: 6,
  },
  currentPriceTextContainer: {
    position: 'absolute',
    zIndex: 1,
    height: '70%',
    width: 90,
    bottom: 130,
  },
  currentPriceDate: {
    fontSize: Scaled.fontSize.h5,
    fontFamily: Fonts.type.black,
    color: Colors.spaceGray,
  },
  currentPriceNumber: {
    marginTop: -5,
    fontSize: Scaled.fontSize.h3,
    fontFamily: Fonts.type.black,
    color: Colors.spaceGray,
  },
  textBox: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 1,
    width: 200,
    top: BUTTON_TOP,
  },
});
