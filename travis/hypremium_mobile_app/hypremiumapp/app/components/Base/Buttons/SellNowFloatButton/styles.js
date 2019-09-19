import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    bottom: 50,
    right: -10,
    height: 50,
    width: 50,
    opacity: 0.4,
  },

  buttonContainer: {
    flex: 1,
    borderRadius: 50,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonImage: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
