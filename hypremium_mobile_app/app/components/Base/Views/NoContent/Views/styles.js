import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../../themes/index';

const SCREEN_WIDTH = Scaled.screen.width;

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  animationContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    height: '30%',
    width: '30%',
  },
  textContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },
  noResultsContainer: {
    zIndex: -1,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    height: SCREEN_WIDTH,
  },
  noResultsIcon: {
    width: 72,
    height: 72,
    margin: 20,
    bottom: 10,
  },
  noResultsText: {
    color: Colors.HLighterGray,
    textAlign: 'center',
    lineHeight: 20,
    width: SCREEN_WIDTH,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    bottom: 20,
  },
  noResultsIconLarge: {
    height: Scaled.screen.width * 0.3,
  },
  largeNoResultsText: {
    textAlign: 'center',
    flex: 1,
    lineHeight: 30,
    color: Colors.HLighterGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
  },
});
