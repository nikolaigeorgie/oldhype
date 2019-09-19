import { StyleSheet } from 'react-native';
import { Colors } from '../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    opacity: 0,
    backgroundColor: Colors.white,
  },
  video: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
});
