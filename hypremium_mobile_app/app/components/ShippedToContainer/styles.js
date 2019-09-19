import { StyleSheet } from 'react-native';
import { Scaled, Colors, Fonts } from '../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: Scaled.screen.width / 12,
  },
  addressContainer: {
    flex: 5,
  },
  addressLabel: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h10,
    paddingBottom: Scaled.screen.width / 30,
  },
  addressText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h10,
    paddingBottom: 2,
    color: Colors.HDarkGray,
  },
  shippingLabelImage: {
    flex: 1,
    alignItems: 'flex-end',
  },
  shippingImage: {
    width: '70%',
  },
});
