import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 0.5,
    height: Scaled.screen.width * 0.59,
    borderRadius: 5,
    shadowColor: '#e1e1e1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1.0,
    shadowRadius: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: '3%',
  },
  animation: {
    borderRadius: 5,
    flex: 1,
  },
});
