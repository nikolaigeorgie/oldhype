import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  descriptionText: {
    width: '100%',
    textAlign: 'center',
    fontFamily: Fonts.type.black,
    fontSize: 18,
    alignSelf: 'center',
    bottom: '2%',
  },
  confirmationText: {
    width: '100%',
    textAlign: 'center',
    fontFamily: Fonts.type.heavy,
    fontSize: 14,
    color: 'black',
    alignSelf: 'center',
    bottom: '2%',
  },
  container: { flex: 1 },
  image: {
    height: 40,
    width: 40,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  textInputContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '3%',
  },
});
