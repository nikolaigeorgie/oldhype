import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    height: Scaled.screen.height * 0.061576,
    width: '65%',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    fontFamily: Fonts.type.medium,
    fontWeight: '500',
    fontSize: Scaled.fontSize.h10,
    borderRadius: Scaled.screen.height * 0.012315,
  },
});
