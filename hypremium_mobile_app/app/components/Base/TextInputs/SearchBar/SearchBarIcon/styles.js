import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

export default StyleSheet.create({
  searchIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Scaled.screen.height * 0.004,
  },
  searchIcon: {
    height: Scaled.screen.width * 0.07,
    width: Scaled.screen.width * 0.07,
  },
  closeButton: {
    height: Scaled.screen.width * 0.04,
    width: Scaled.screen.width * 0.04,
  },
});
