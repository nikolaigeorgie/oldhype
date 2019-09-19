import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const screenWidth = Scaled.screen.width;

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width * 0.13,
    position: 'absolute',
    bottom: 0,
    zIndex: 2,
  },
  contentContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Scaled.screen.width * 0.04,
    width: screenWidth,
  },
  sortOptionText: {
    fontSize: Scaled.fontSize.h9,
    textAlign: 'center',
    color: Colors.fallout,
    fontFamily: Fonts.type.medium,
  },
  sortOptionTextSelected: {
    fontSize: Scaled.fontSize.h9,
    textAlign: 'center',
    color: Colors.fallout,
    fontFamily: Fonts.type.black,
  },
  sortOptionButtonSelected: {
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  sortOptionButton: {
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
