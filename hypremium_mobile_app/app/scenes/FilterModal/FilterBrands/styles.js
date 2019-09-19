import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: Scaled.screen.width / 25,
    justifyContent: 'center',
    top: Scaled.screen.width / 35,
  },
});
