import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../themes/index';

export default StyleSheet.create({
  wrapper: {
    width: '70%',
  },
  productName: {
    fontSize: Scaled.fontSize.h7,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.black,
  },
  titleContainer: {
    width: '70%',
  },
  category: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    bottom: Scaled.screen.width * 0.02,
  },
});
