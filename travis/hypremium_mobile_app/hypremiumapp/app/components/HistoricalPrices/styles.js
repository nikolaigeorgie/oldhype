import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../themes/';

const { width } = Scaled.screen;

export default StyleSheet.create({
  historicalContainer: {
    width,
    flex: 1,
    backgroundColor: Colors.white,
  },
  loader: {
    height: '25%',
    width: '25%',
  },
});
