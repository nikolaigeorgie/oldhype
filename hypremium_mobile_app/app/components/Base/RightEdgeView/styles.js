import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    height: Scaled.screen.height,
    width: Scaled.screen.width / 8,
    backgroundColor: 'transparent',
    zIndex: 4,
    right: 0,
  },
  touchable: { height: '100%' },
});
