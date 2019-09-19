import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  container: { flex: 8.8 },
  popularHeader: {
    top: Scaled.screen.width * 0.015,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    textAlign: 'left',
    paddingLeft: Scaled.screen.width * 0.03,
    fontWeight: '600',
    justifyContent: 'center',
  },
  list: {
    flex: 1,
  },
});
