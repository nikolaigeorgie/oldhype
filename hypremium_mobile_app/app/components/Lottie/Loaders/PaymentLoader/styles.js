import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 0.5,
    height: 250,
    borderRadius: 5,
    shadowColor: '#e1e1e1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1.0,
    shadowRadius: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: '1%',
  },
  animation: {
    height: '100%',
    width: '100%',
    flex: 1,
  },
});
