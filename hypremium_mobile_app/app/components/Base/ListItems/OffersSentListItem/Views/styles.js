import { StyleSheet } from 'react-native';
import {
  Colors,
  Scaled,
  Fonts,
  ApplicationStyles,
} from '../../../../../themes';

export default StyleSheet.create({
  containerView: {
    zIndex: 0,
    height: Scaled.screen.width * 0.45,
    width: '85%',
    marginBottom: Scaled.screen.width * 0.055,
    borderRadius: Scaled.screen.width * 0.05,
    backgroundColor: Colors.white,
    ...ApplicationStyles.listingsShadow,
    alignSelf: 'center',
  },
  cardTouchableContainer: {
    flex: 1,
  },
  itemsContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Scaled.screen.width / 20,
    paddingVertical: Scaled.screen.width / 40,
  },
  // left container on right
  leftContainer: {
    flex: 1,
  },
  titleContainer: {
    flex: 1,
  },
  titleText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    width: Scaled.screen.width * 0.43,
  },
  sizeText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
  },
  imageContainer: {
    flex: 4,
    justifyContent: 'center',
  },
  image: {
    height: Scaled.screen.width * 0.2,
    width: Scaled.screen.width * 0.2,
  },
  dotAndDateContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    height: Scaled.screen.width / 55,
    width: Scaled.screen.width / 55,
    borderRadius: Scaled.screen.width / 55,
    backgroundColor: Colors.green,
  },
  timestampText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HDarkGray,
    paddingLeft: Scaled.screen.width / 50,
  },
  // details container on right
  detailsContainer: {
    flex: 1.5,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  sellingPriceContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  priceLabel: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    paddingTop: 5,
  },
  priceText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h4,
  },
  offerAndLowestListingContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  smallDetailsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsLabel: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h13,
    color: Colors.HMediumGray,
    marginBottom: 2,
  },
  detailsPriceContainer: {
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    width: '80%',
    height: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Scaled.screen.width / 2,
  },
  detailsText: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h9,
  },
});
