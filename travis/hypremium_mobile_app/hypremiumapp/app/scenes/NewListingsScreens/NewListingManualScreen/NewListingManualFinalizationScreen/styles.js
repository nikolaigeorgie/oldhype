import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  nextButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    alignSelf: 'center',
    marginVertical: Scaled.screen.width * 0.025,
    height: Scaled.screen.width * 0.13,
  },
});
