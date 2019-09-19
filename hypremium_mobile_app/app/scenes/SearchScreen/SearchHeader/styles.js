import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    marginTop: Scaled.screen.width * 0.08,
    marginHorizontal: Scaled.screen.width * 0.09,
  },
  searchBarTopStatic: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  searchBarTopStaticText: {
    fontFamily: Fonts.type.helvetica,
    fontSize: Scaled.fontSize.h8,
    fontWeight: '500',
    letterSpacing: -0.4,
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.1,
    paddingTop: Scaled.screen.width * 0.05,
  },
  filterContainer: {
    marginBottom: Scaled.screen.width * 0.05,
    zIndex: 5,
  },
});
