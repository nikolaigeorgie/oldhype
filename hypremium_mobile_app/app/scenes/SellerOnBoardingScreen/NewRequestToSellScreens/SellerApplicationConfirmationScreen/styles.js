import { StyleSheet } from 'react-native';
import { Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  contentContainer: { alignItems: 'center', height: '40%', top: '10%' },
  confirmationHeader: {
    alignSelf: 'center',
    fontFamily: Fonts.type.black,
    fontSize: 30,
  },
  confirmationText: {
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.type.heavy,
    paddingHorizontal: '10%',
  },
  buttonContainer: {
    width: '50%',
    alignSelf: 'center',
    bottom: '5%',
    position: 'absolute',
  },
});
