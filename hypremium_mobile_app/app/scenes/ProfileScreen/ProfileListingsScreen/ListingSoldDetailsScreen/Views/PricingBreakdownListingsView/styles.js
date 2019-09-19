import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: Scaled.screen.width / 12,
    paddingBottom: Scaled.screen.width / 5,
  },
  lineItemContainer: {
    flex: 1,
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
});
