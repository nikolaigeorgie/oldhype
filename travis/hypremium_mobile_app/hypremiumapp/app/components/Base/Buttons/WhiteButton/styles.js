import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled, Colors } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    borderRadius: 7,
    shadowColor: Colors.HLighterGray,
    shadowOffset: { width: 0.5, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  bigContainer: {
    paddingVertical: Scaled.screen.height * 0.02,
    height: ifIphoneX(50) || 55,
  },
  smallContainer: {
    height: 40,
  },
  bigText: {
    fontFamily: Fonts.type.heavy,
    fontSize: 17,
    height: '100%',
    textAlign: 'center',
  },
  smallText: {
    fontSize: Scaled.fontSize.h10,
    height: '100%',
    fontFamily: Fonts.type.medium,
    textAlign: 'center',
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
