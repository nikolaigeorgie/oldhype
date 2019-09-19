import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled } from '../../../../../themes';

const BORDER_RADIUS = Scaled.screen.width * 0.05;

export default StyleSheet.create({
  wrapper: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: 'white',
    height: Scaled.screen.width * 0.45,
    marginHorizontal: '7%',
    ...ApplicationStyles.baseShadow,
  },
  container: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: 'white',
    height: Scaled.screen.width * 0.45,
    overflow: 'hidden',
  },
  animationContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  animation: {
    width: '100%',
    height: '100%',
    backgroundColor: 'orange',
  },
});
