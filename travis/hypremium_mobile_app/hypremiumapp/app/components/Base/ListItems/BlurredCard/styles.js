import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  card: {
    borderRadius: Scaled.screen.width * 0.01,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  soldOutText: {
    textAlign: 'center',
    bottom: Scaled.screen.width * 0.01,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
    position: 'absolute',
    color: '#BFBFBF',
  },
});
