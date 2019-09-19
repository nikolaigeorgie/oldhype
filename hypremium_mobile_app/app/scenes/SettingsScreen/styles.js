import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  wrapper: { flex: 1 },
  componentsContainer: {
    flex: 1,
    zIndex: 1,
  },
  absoluteContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});
