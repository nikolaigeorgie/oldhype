import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../themes/index';

export default StyleSheet.create({
  containerView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 10,
    height: 40,
  },
  buttonContainer: {
    borderColor: Colors.white,
    borderRadius: 7.5,
    borderWidth: 2,
    width: '55%',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: 10,
    letterSpacing: 2,
  },
});
