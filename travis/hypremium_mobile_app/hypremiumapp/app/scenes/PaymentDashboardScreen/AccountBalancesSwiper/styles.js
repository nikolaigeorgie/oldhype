import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222',
    flex: 1.3,
  },
  activeDot: {
    backgroundColor: '#666',
    width: 5,
    height: 5,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: -10,
  },
  dot: {
    backgroundColor: '#333',
    width: 5,
    height: 5,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: -10,
  },
});
