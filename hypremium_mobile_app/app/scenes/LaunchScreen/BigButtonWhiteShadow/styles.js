import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../themes';

export default StyleSheet.create({
  containerView: {
    borderRadius: 5,
    shadowColor: Colors.white,
    shadowOffset: { width: 0.5, height: 3 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 3,
    paddingHorizontal: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    paddingVertical: Scaled.screen.height * 0.02,
    height: Scaled.screen.height * 0.062,
    width: '44%',
  },
  text: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h8,
    height: '100%',
    letterSpacing: 0.5,
  },
  image: {
    height: 8,
    width: 13,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
