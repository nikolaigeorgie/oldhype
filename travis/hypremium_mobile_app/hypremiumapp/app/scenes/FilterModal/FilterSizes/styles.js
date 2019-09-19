import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    bottom: Scaled.screen.width / 40,
  },
  sizeListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
