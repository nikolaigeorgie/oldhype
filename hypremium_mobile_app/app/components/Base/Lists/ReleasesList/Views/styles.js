import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    top: Scaled.screen.width * 0.009,
  },
  contentContainer: {
    right: Scaled.screen.width * 0.25,
    paddingBottom: Scaled.screen.width * 0.03,
  },
});
