import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  contentContainer: {
    alignItems: 'center',
  },
  fadeView: {
    height: '50%',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    bottom: '-50%',
  },
});
