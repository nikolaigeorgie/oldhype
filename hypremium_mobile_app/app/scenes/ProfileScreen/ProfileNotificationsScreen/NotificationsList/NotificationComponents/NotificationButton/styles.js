import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    bottom: 5,
  },
  button: {
    width: `${Scaled.screen.width * 0.2}%`,
    height: `${Scaled.screen.width * 0.1}%`,
    borderWidth: 1,
    borderColor: '#d5d5d5',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: Scaled.fontSize.h11,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.heavy,
  },
});
