import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

const SCREEN_WIDTH = Scaled.screen.width;

export default StyleSheet.create({
  searchWrapperCollapsed: {
    zIndex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: SCREEN_WIDTH,
  },
  searchView: {
    flex: 1,
  },
  searchContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    height: Scaled.screen.width * 0.14,
    borderRadius: Scaled.screen.width * 0.03,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: Scaled.screen.width * 0.05,
    shadowColor: '#aaa',
    width: Scaled.screen.width * 0.85,
    alignSelf: 'center',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 0.5,
    zIndex: 4,
  },
  searchSuggestionsView: {
    marginHorizontal: 10,
    shadowColor: '#aaa',
    overflow: 'hidden',
    shadowOffset: {
      width: 0,
      height: 1.0,
    },
    shadowRadius: 3.0,
    shadowOpacity: 1.0,
    zIndex: 3,
    borderRadius: 5,
    backgroundColor: '#fff',
    alignSelf: 'center',
    width: SCREEN_WIDTH,
  },
  textInput: {
    flex: 1,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
    zIndex: 4,
  },
});
