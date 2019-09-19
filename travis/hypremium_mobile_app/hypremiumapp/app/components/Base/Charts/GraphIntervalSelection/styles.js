import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const screenWidth = Scaled.screen.width;

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width * 0.13,
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#f7f7f7',
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: screenWidth,
  },
  sortOptionButton: {
    backgroundColor: 'transparent',
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.1,
    width: Scaled.screen.width * 0.13,
    alignSelf: 'center',
    justifyContent: 'center',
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
});
