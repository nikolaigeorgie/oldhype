import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    height: Scaled.screen.height,
  },
  contentContainer: {
    marginTop: Scaled.screen.width / 2.6,
  },
  loaderWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderContainer: {
    width: '30%',
    height: '30%',
  },
});
