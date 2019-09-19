import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    alignSelf: 'center',
    marginVertical: Scaled.screen.width * 0.025,
    height: Scaled.screen.width * 0.13,
  },
  nextButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Scaled.screen.width * 0.025,
  },
});
