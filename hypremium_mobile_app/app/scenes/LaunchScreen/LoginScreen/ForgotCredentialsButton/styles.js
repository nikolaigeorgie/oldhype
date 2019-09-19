import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 15,
    width: '100%',
  },
  text: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
});
