import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  suggestionsContainer: {
    flex: 1,
    top: Scaled.screen.width * 0.03,
    justifyContent: 'flex-start',
  },
});
