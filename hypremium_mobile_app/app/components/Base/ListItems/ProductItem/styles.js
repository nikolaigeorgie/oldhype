import { StyleSheet } from 'react-native';
import Fonts from '../../../../themes/Fonts';
import { Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  container: {
    paddingHorizontal: Scaled.screen.width * 0.03,
  },
  productName: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
  },
  productCategory: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
  productHighestOffer: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    color: Colors.black,
  },
});
