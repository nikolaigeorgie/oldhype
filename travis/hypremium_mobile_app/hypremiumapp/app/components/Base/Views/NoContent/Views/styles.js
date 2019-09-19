import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes/index';

const SCREEN_WIDTH = Scaled.screen.width;

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    alignSelf: 'center',
  },
  animationContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    height: '30%',
    width: '30%',
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
    color: '#AEAEAE',
    textAlign: 'center',
    lineHeight: 20,
    width: SCREEN_WIDTH,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    bottom: 10,
  },
});
