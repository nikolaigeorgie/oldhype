import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';
import Styles from '../../../../themes/Styles';

export default StyleSheet.create({
  detailedContainer: {
    ...Styles.wideCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    marginHorizontal: Scaled.screen.width * 0.024,
    flexShrink: 20,
    ...Styles.blurredCardContainer,
  },
  imageContainer: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 20,
  },
  titleText: {
    fontFamily: Fonts.type.base,
    fontWeight: 'bold',
    fontSize: Scaled.fontSize.h9,
    flexShrink: 20,
  },
  itemPrice: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h10,
    flexShrink: 20,
  },

  rightSide: {
    flex: 5,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pinAndShareContainer: {
    flex: 3,
    width: '30%',
    flexDirection: 'row',
    alignSelf: 'flex-end',
  },
  productDetails: {
    flex: 5,
    flexShrink: 20,
    alignSelf: 'flex-start',
  },
});
