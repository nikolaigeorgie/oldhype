import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  container: { flex: 1 },
  parentContainer: {
    alignItems: 'center',
    zIndex: 1,
    height: '100%',
    width: '100%',
  },
  animation: {
    backgroundColor: 'transparent',
    width: Scaled.screen.width * 0.3,
    height: Scaled.screen.width * 0.3,
    bottom: '1%',
    flex: 1,
  },
  video: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
    position: 'absolute',
  },
  bottomAnimation: {
    bottom: 0,
    right: 0,
    left: 0,
    position: 'absolute',
    height: 6,
    width: Scaled.screen.width,
  },
});
