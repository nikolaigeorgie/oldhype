import { StyleSheet } from 'react-native';
import { Colors } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  activeDot: {
    backgroundColor: Colors.white,
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    marginTop: 3,
    marginBottom: -10,
  },
  dot: {
    backgroundColor: Colors.HMediumGray,
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    marginTop: 3,
    marginBottom: -10,
  },
});
