import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts, Styles } from '../../../../../themes';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

const borderRadius = Scaled.screen.width * 0.01;

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: (Scaled.screen.width * 0.045) / 2,
    ...Styles.blurredCardContainer,
  },
  imageContainer: { height: '68%' },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0,
  },
  productImage: {
    alignSelf: 'center',
    height: '98%',
    width: Scaled.screen.width * 0.275,
  },
  soldOutText: {
    textAlign: 'center',
    bottom: Scaled.screen.width * 0.01,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
    position: 'absolute',
    color: '#BFBFBF',
    width: Scaled.screen.width * 0.425,
  },
  bottomCard: {
    backgroundColor: 'white',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    height: '32%',
    width: Scaled.screen.width * 0.425,
    borderBottomRightRadius: borderRadius,
    borderBottomLeftRadius: borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Scaled.screen.width * 0.02,
    ...ApplicationStyles.baseTopShadow,
  },
  textContainer: {
    justifyContent: 'space-between',
    height: '70%',
    width: '80%',
  },
  priceContainer: {
    height: '70%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    right: Scaled.screen.width * 0.02,
  },
  productName: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
  },
  productCategory: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
  },
  priceStyle: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
  },
});
