import { StyleSheet, Dimensions } from 'react-native';
import { Fonts } from '../../themes';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  noDraftsContainer: {
    position: 'absolute',
    zIndex: -1,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noDraftsText: {
    fontFamily: Fonts.type.heavy,
    fontSize: 17,
  },
});
