import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../themes/index';

export default StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    marginVertical: Scaled.screen.width * 0.007,
  },
  detailText: {
    fontFamily: Fonts.type.base,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h10,
  },
  detailKey: {
    fontFamily: Fonts.type.medium,
    color: Colors.HLighterGray,
    fontSize: Scaled.fontSize.h10,
  },
});
