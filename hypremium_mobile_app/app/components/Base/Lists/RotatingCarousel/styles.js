import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes/index';

const SCREEN_WIDTH = Scaled.screen.width;

export default StyleSheet.create({
  indicator: {
    alignSelf: 'center',
    position: 'absolute',
    zIndex: 1,
    height: Scaled.screen.height * 0.0104,
  },
  container: {
    flex: 1,
    width: SCREEN_WIDTH / 1.2,
    alignSelf: 'center',
  },
  header: {
    height: Scaled.screen.height * 0.030788,
    width: SCREEN_WIDTH / 1.2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Scaled.screen.height * 0.004926,
  },
  carouselContainer: {
    height: 70,
    width: SCREEN_WIDTH / 1.2,
    alignSelf: 'center',
    borderRadius: 10,
    shadowColor: Colors.HLighterGray,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 0.5,
    backgroundColor: Colors.white,
  },
  headerText: {
    fontFamily: Fonts.type.medium,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h10,
  },
  sizeText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h10,
  },
});
