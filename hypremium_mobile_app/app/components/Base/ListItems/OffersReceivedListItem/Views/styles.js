import { StyleSheet } from 'react-native';
import {
  Colors,
  Fonts,
  Scaled,
  ApplicationStyles,
} from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    height: Scaled.screen.width / 2.8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    marginRight: 15,
  },
  imageContainer: {
    flex: 3,
    height: '100%',
    width: '100%',
    ...ApplicationStyles.lightWhiteShadow,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
  },
  image: {
    height: '70%',
    width: '100%',
  },
  infoContainer: {
    flex: 1,
  },
  circleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    ...ApplicationStyles.mediumShadow,
  },
  percentageText: {
    fontFamily: Fonts.type.base,
  },
  priceContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceLabelText: {
    fontFamily: Fonts.type.light,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h12,
  },
  offerContainer: {
    backgroundColor: Colors.opaqueGray,
    width: '80%',
    height: '40%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    borderRadius: 20,
  },
  offerText: {
    fontFamily: Fonts.type.black,
    fontSize: Fonts.type.h10,
  },
});
