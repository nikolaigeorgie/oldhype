import { StyleSheet } from 'react-native';
import { Colors } from '../../../../../../../themes';

export default StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: Colors.white },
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
    flex: 1.2,
  },
});
