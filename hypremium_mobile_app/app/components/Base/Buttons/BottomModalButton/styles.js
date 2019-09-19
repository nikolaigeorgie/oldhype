import { StyleSheet } from 'react-native';
import { Colors } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    color: Colors.HDarkGray,
  },
  disabledText: {
    fontSize: 16,
    color: '#cecece',
  },
});
