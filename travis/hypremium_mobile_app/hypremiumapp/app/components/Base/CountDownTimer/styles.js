import { StyleSheet } from 'react-native';
import { Fonts } from '../../../themes';

export default StyleSheet.create({
  containerView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    width: '100%',
  },
  text: {
    fontSize: 20,
    fontFamily: Fonts.type.heavy,
  },
});
