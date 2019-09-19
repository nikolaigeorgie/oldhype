import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chart: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: Colors.black,
    padding: Scaled.screen.height * 0.05,
  },
  textContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  text: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    color: Colors.HLighterGray,
  },
});
