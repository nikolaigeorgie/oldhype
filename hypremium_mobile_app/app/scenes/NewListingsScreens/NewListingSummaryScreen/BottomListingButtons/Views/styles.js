import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  bottomButtonsContainer: {
    marginHorizontal: 25,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
  },
  centerButton: {
    justifyContent: 'center',
    bottom: Scaled.screen.width * 0.1,
  },
});
