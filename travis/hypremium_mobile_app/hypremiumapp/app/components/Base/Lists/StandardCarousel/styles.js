import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../themes/index';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;

const carouselHeight = ifIphoneX(SCREEN_HEIGHT / 7) || SCREEN_HEIGHT / 6;

export default StyleSheet.create({
  headerText: {
    zIndex: 1,
    fontSize: Scaled.fontSize.h8,
    textAlign: 'center',
    fontFamily: Fonts.type.black,
    alignSelf: 'center',
    top: Scaled.screen.width * 0.01,
  },
  carouselContainer: {
    height: carouselHeight,
    width: SCREEN_WIDTH / 1.2,
    alignSelf: 'center',
    borderRadius: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 0.5,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 5,
  },
});
