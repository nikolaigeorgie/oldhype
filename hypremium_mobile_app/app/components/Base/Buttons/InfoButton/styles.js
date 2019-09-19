import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  image: {
    height: '55%',
    width: '55%',
    tintColor: Colors.HDarkGray,
  },
  button: {
    height: Scaled.screen.width * 0.09,
    width: Scaled.screen.width * 0.09,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    shadowColor: '#aaa',
    borderRadius: Scaled.screen.width * 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 1,
  },
});
