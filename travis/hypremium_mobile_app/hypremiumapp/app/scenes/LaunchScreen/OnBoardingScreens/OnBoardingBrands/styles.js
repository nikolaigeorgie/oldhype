import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: { opacity: 1, flex: 1 },
  scrollContainer: {
    height: '100%',
    width: Scaled.screen.width,
    alignSelf: 'center',
  },
});
