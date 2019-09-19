import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../themes/index';

export default StyleSheet.create({
  showAllContainer: {
    flexDirection: 'row',
    marginHorizontal: Scaled.screen.width * 0.06,
    justifyContent: 'space-between',
    height: Scaled.screen.width * 0.22,
    alignItems: 'flex-end',
  },
  headerText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h5,
  },
  amountAddedText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
    marginTop: Scaled.screen.height * 0.01,
    marginBottom: Scaled.screen.height * 0.015,
  },
});
