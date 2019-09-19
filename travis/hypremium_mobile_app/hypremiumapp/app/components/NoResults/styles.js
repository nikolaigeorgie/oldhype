import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../themes';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    height: SCREEN_WIDTH,
    width: SCREEN_WIDTH,
  },
  noResultsIcon: {
    width: 100,
    height: 100,
    tintColor: Colors.steel,
    margin: 40,
  },
  noResultsText: {
    color: Colors.steel,
    textAlign: 'center',
    lineHeight: 20,
    width: SCREEN_WIDTH,
    height: 20,
  },
});
