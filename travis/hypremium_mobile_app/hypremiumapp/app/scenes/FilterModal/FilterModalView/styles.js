import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

const buttonTop = Scaled.screen.width / 3;

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    margin: 0,
    backgroundColor: 'white',
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: { flex: 1 },
  buttonContainer: {
    top: buttonTop,
    alignSelf: 'center',
  },
});
