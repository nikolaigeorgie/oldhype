import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  childrenContainer: { height: Scaled.screen.width * 0.6 },
});
