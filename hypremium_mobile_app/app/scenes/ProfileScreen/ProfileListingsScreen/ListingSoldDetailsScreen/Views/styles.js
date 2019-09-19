import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  // NavBar
  backArrowIcon: {
    width: 15,
    height: 15,
  },
  titleStyle: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    letterSpacing: 0,
  },
  // Shipping Blurb
  shippingText: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h10,
    paddingHorizontal: Scaled.screen.width / 20,
    alignSelf: 'center',
    textAlign: 'center',
  },
});
