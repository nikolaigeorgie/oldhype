import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    alignSelf: 'center',
    position: 'absolute',
    left: Scaled.screen.height * 0.072,
    width: Scaled.screen.height * 0.036,
    height: Scaled.screen.height * 0.036,
  },
  shareButton: {
    left: 0,
    position: 'relative',
  },
  animation: {
    fontSize: Scaled.fontSize.h8,
    bottom: Scaled.screen.width * 0.005,
  },
});
