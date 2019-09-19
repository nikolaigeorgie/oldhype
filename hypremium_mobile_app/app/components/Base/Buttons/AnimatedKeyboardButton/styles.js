import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: Fonts.type.heavy,
    fontSize: 12,
    color: '#fff',
    letterSpacing: 1,
  },
});
