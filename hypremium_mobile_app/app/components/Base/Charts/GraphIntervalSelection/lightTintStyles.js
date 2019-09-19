import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const screenWidth = Scaled.screen.width;

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width * 0.13,
    position: 'absolute',
    bottom: 0,
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: screenWidth,
  },
  sortOptionButton: {
    alignSelf: 'center',
    justifyContent: 'center',
  },
  sortOptionButtonSelected: {
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.HLightestGray,
    borderRadius: Scaled.screen.width * 0.01,
    height: Scaled.screen.width * 0.1,
    width: Scaled.screen.width * 0.09,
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
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.black,
  },
});
