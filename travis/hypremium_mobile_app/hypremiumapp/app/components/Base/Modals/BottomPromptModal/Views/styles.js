import { StyleSheet } from 'react-native';
import { Fonts, Colors } from '../../../../../themes';
import Scaled from '../../../../../themes/Scaled';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Scaled.screen.width / 10,
  },
  headerContainer: {
    flex: 1.3,
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  bottomButtonContainer: {
    flex: 4,
    width: '100%',
    justifyContent: 'flex-end',
  },
  finePrintText: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HDarkGray,
    alignSelf: 'center',
    textAlign: 'center',
    paddingBottom: 20,
    paddingHorizontal: Scaled.screen.width / 20,
  },

  // product information section
  ItemInformationContainer: {
    flex: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.HLightestGray,
  },
  informationImage: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: Scaled.screen.width / 20,
  },
  productPhoto: {
    width: '60%',
    height: '60%',
  },
  informationTextContainer: {
    flex: 2,
  },
  titleText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h8,
  },
  sizeText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
    marginTop: 4,
  },
  priceContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: Scaled.screen.width / 20,
  },
  priceText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h6,
  },

  // pricingInformationContainer section
  pricingInformationContainer: {
    flex: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.HLightestGray,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: Scaled.screen.width / 20,
  },
  logoImage: {
    width: '60%',
    height: '60%',
  },
  labelContainer: {
    flex: 2,
  },
  feeLabelText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
  feeLabelTextDark: {
    marginTop: 10,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  priceBreakdownContainer: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: Scaled.screen.width / 20,
  },

  // outcome flow section (view)
  outcomeContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outcomeText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h4,
    marginBottom: '-15%',
  },

  // loading container
  loadingContainer: {
    flex: 1,
    width: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
