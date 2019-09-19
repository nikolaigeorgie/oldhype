import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';

const { height } = Scaled.screen;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  formContainer: {
    height: height * 0.7,
  },
  bottomButtonContainer: {
    alignSelf: 'center',
    position: 'absolute',
    width: '85%',
    alignItems: 'center',
  },
});
