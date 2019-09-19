import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    height: Scaled.screen.width * 0.15,
    width: Scaled.screen.width * 0.1,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    color: 'rgba(0, 0, 0, 0.8)',
    fontFamily: Fonts.type.base,
    fontWeight: '500',
    fontSize: Scaled.fontSize.h7,
    borderRadius: 3,
  },
});
