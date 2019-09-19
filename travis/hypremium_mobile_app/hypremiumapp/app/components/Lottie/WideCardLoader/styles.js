import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  animation: {
    flex: 1,
  },
  containerView: {
    zIndex: 0,
    height: 130,
    width: '100%',
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 1,
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  cardTouchableContainer: {
    flex: 1,
    padding: 25,
  },
});
