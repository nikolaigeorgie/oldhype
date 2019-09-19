import { StyleSheet } from 'react-native';
import Scaled from '../../../../themes/Scaled';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
  scrollContainer: {
    paddingTop: Scaled.screen.height / 7,
    paddingBottom: Scaled.screen.height / 20,
    height: Scaled.screen.height * 0.98,
    backgroundColor: 'white',
    alignItems: 'center',
  },
});
