import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    width: '90%',
    height: Scaled.screen.width * 0.7,
    bottom:
      ifIphoneX(Scaled.screen.width * 0.07) || Scaled.screen.width * 0.002,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h6,
    color: 'rgba(0, 0, 0, 0.4)',
    fontWeight: '500',
  },
  backArrowIcon: {
    height: 15,
    width: 15,
    tintColor: 'rgba(0, 0, 0, 0.4)',
  },
});
