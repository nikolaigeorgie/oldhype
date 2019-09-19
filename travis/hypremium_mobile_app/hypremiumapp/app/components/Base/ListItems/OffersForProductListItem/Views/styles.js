import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Colors,
  Fonts,
  Scaled,
} from '../../../../../themes';

const CARD_HEIGHT = Scaled.screen.width * 0.5;
const PADDING = CARD_HEIGHT / 7;
const IMAGE_RADIUS = Scaled.screen.width / 6;

export default StyleSheet.create({
  mainContainer: {
    height: CARD_HEIGHT,
    paddingTop: PADDING,
    flexDirection: 'row',
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  brandImage: {
    width: IMAGE_RADIUS,
    height: IMAGE_RADIUS,
    borderRadius: 24,
    ...ApplicationStyles.mediumShadow,
  },
  verticalLine: {
    position: 'absolute',
    height: CARD_HEIGHT,
    width: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  verticalLineLong: {
    height: CARD_HEIGHT * 3,
  },
  rightContainer: {
    flex: 2.5,
  },
  brandAndTimestampContainer: {
    flex: 1,
  },
  productTitleText: {
    width: '80%',
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.medium,
  },
  timestampText: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
  },
  priceAndActionContainer: {
    flex: 3,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    marginLeft: Scaled.screen.width / 31,
  },
});
