import { StyleSheet } from 'react-native';
import Scaled from '../../themes/Scaled';

export default StyleSheet.create({
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    right: Scaled.screen.width * 0.03,
  },
  iconTouchContainer: {
    marginTop: 0,
  },
});
