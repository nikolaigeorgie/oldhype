import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    top: 0,
    left: 0,
    height: 20,
    width: 60,
    zIndex: 5,
  },
  closeImage: {
    height: 18,
    width: 25,
    alignSelf: 'center',
    tintColor: 'white',
  },
  header: {
    flexDirection: 'row',
    padding: 0,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  retakeText: { color: 'white' },
});
