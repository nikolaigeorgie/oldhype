import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderContainer: {
    width: '30%',
    height: '30%',
  },
});
