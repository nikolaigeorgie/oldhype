import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

export default StyleSheet.create({
  searchIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
  },
  closeButton: {
    height: Scaled.screen.width * 0.04,
    width: Scaled.screen.width * 0.04,
  },
});
