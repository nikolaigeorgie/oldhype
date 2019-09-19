import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../../themes';

export default StyleSheet.create({
  container: {
    height: Scaled.screen.height,
    width: Scaled.screen.width,
    backgroundColor: Colors.white,
    paddingTop: Scaled.screen.height * 0.1,
  },
});
