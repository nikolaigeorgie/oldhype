import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    height: ifIphoneX(Scaled.screen.width * 0.3) || Scaled.screen.width * 0.15,
    width: Scaled.screen.width,
    alignItems: 'center',
    top: ifIphoneX(Scaled.screen.width * 0.15) || Scaled.screen.height * 0.07,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkMarkImage: {
    height: Scaled.screen.width * 0.08,
    width: Scaled.screen.width * 0.08,
    marginRight: Scaled.screen.width * 0.01,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderHeaderText: {
    fontSize: Scaled.fontSize.h7,
    fontFamily: Fonts.type.heavy,
    color: '#4A4A4A',
  },
  orderFooterText: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
    textAlign: 'center',
    color: '#9B9B9B',
  },
  closeButtonImage: {
    tintColor: 'black',
    height: Scaled.screen.width * 0.045,
    width: Scaled.screen.width * 0.045,
  },
  closeButton: {
    position: 'absolute',
    left: '5%',
  },
  checkMarkOrder: {
    marginRight: 10,
  },
});
