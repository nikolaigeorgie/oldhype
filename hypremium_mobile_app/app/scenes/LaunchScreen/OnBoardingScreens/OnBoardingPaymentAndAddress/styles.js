import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    opacity: 0,
  },
  button: {
    width: '100%',
    marginVertical: Scaled.screen.height * 0.02,
  },
  buttonContainer: {
    width: '85%',
    alignItems: 'center',
    bottom: Scaled.screen.width * 0.2,
    marginHorizontal: 50,
  },
});
