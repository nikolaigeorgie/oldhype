import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    marginHorizontal: Scaled.screen.width * 0.06,
    marginTop: Scaled.screen.width * 0.09,
    marginBottom: Scaled.screen.width * 0.04,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Scaled.screen.width * 0.01,
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  feeText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    color: '#4A4A4A',
  },
  descriptionText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: '#9B9B9B',
  },
});
