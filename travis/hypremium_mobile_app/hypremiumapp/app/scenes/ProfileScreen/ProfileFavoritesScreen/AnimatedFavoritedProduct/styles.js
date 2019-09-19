import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../../themes';

const BORDER_RADIUS = Scaled.screen.width * 0.03;

export default StyleSheet.create({
  detailedContainer: {
    height: Scaled.screen.width * 0.42,
    flexDirection: 'row',
    marginHorizontal: '7%',
    borderRadius: BORDER_RADIUS,
    flexShrink: 20,
    backgroundColor: Colors.white,
    ...ApplicationStyles.baseShadow,
  },
  gridContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    width: Scaled.screen.width * 0.43,
    borderRadius: Scaled.screen.width * 0.01,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.white,
    height: Scaled.screen.width * 0.59,
    marginHorizontal: Scaled.screen.width * 0.024,
    marginVertical: Scaled.screen.width * 0.024,
    flexShrink: 20,
  },
  imageContainer: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 20,
  },
  rightSide: {
    flex: 5,
    flexShrink: 20,
  },
  titleText: {
    fontFamily: Fonts.type.base,
    fontWeight: 'bold',
    fontSize: Scaled.fontSize.h10,
    flexShrink: 20,
  },
  itemPrice: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h10,
    flexShrink: 20,
  },
  pinAndShareContainer: {
    flex: 5,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexShrink: 20,
  },
  productDetails: {
    flex: 7,
    flexShrink: 20,
  },
});
