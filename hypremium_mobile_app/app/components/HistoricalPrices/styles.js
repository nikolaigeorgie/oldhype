import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../themes/';

const { width } = Scaled.screen;

export default StyleSheet.create({
  historicalContainer: {
    width,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  loader: {
    height: '14%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
