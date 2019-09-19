import { StyleSheet } from 'react-native';
import Scaled from '../../../../themes/Scaled';

export default StyleSheet.create({
  container: {
    height: 100,
    position: 'absolute',
    right: '0%',
    width: 20,
    bottom: Scaled.screen.height * 0.2,
  },
});
