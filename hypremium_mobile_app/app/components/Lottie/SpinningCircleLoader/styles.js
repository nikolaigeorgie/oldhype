import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  parentContainer: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenLoader: {
    height: Scaled.screen.height,
    width: Scaled.screen.width * 0.2,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
