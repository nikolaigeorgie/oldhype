import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    backgroundColor: Colors.white,
    borderRadius: Scaled.screen.width / 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
  },
});
