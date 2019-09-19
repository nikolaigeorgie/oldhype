import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconStyle: {
    height: 40,
    width: 40,
  },
  notification: {
    height: 5,
    width: 5,
    borderRadius: 2.5,
    bottom: 26,
    right: '40%',
    backgroundColor: '#F1373A',
    position: 'absolute',
    zIndex: 1,
  },
});
