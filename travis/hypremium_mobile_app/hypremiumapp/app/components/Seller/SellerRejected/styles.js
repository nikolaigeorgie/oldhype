import { StyleSheet } from 'react-native';
import { Fonts } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  centerNoContent: {
    flex: 6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  textContainer: {
    flex: 0.5,
    paddingTop: 10,
    bottom: '15%',
  },
  noContentText: {
    textAlign: 'center',
    fontFamily: Fonts.type.base,
    fontWeight: '500',
    fontSize: 15,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
