import { StyleSheet } from 'react-native';
import { ApplicationStyles } from '../../../../../themes';

const DIAMETER = 40;

export default StyleSheet.create({
  mainContainer: {
    height: DIAMETER,
    width: DIAMETER,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: DIAMETER / 2,
    ...ApplicationStyles.mediumShadow,
  },
  image: {
    height: DIAMETER / 2,
    width: DIAMETER / 2,
    tintColor: '#fff',
  },
  touchId: {
    height: DIAMETER / 1.35,
    width: DIAMETER / 1.35,
    tintColor: '#fff',
  },
  faceId: {
    height: DIAMETER / 1.6,
    width: DIAMETER / 1.6,
    tintColor: '#fff',
  },
});
