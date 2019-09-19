import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../themes';

export default StyleSheet.create({
  searchedItemContainer: {
    flex: 1,
    marginTop: Scaled.screen.width * 0.04,
  },
  searchedItem: {
    color: Colors.HLighterGray,
    paddingLeft: Scaled.screen.width * 0.04,
    fontFamily: Fonts.type.book,
    fontSize: Scaled.fontSize.h9,
  },
});
