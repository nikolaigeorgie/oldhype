import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    width: '100%',
    paddingHorizontal: Scaled.screen.width / 12,
  },
  lineItemContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: Scaled.screen.width / 35,
  },
  label: {
    fontFamily: Fonts.type.medium,
    fontSize: Fonts.size.h10,
    color: Colors.HMediumGray,
  },
  amount: {
    fontFamily: Fonts.type.medium,
    fontSize: Fonts.size.h10,
    color: Colors.HMediumGray,
  },
  bold: {
    fontFamily: Fonts.type.medium,
    color: Colors.black,
  },
  green: {
    color: Colors.green,
  },
});
