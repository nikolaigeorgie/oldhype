import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../themes';

const SCALED_HEIGHT = Scaled.screen.width * 0.095;
const SCALED_WIDTH = SCALED_HEIGHT;

export default StyleSheet.create({
  container: {
    width: SCALED_WIDTH,
    alignItems: 'center',
    height: SCALED_HEIGHT,
    justifyContent: 'center',
  },
  imageContainer: {
    height: SCALED_HEIGHT,
    width: SCALED_WIDTH,
    justifyContent: 'center',
  },
  tabIconStyle: {
    height: SCALED_HEIGHT,
    width: SCALED_WIDTH,
    borderColor: Colors.black,
    alignSelf: 'center',
    borderRadius: SCALED_HEIGHT / 2,
  },
});
