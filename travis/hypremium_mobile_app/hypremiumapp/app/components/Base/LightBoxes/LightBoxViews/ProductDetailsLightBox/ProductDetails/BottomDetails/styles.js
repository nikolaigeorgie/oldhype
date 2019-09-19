import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  chartDetailsContainer: {
    flex: 5,
    zIndex: 1,
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  relatedProductsContainer: {
    justifyContent: 'center',
  },
});
