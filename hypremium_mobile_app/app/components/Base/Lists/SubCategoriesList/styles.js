import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    height: Scaled.screen.height * 0.082,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  contentContainer: {
    alignItems: 'flex-start',
    paddingTop: Scaled.screen.width * 0.02,
  },
  fadeView: {
    height: '50%',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    bottom: '-50%',
  },
});
