import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../../themes/index';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: 25,
    marginBottom: 10,
  },
  explanationText: {
    fontFamily: Fonts.type.light,
    fontSize: 15,
    textAlign: 'center',
    width: '80%',
  },
  buttonContainer: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  greenCheck: {
    height: 90,
    alignItems: 'center',
    marginTop: '10%',
  },
});
