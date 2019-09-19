import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  feesHeaderText: {
    fontSize: Scaled.fontSize.h9,
    height: '22%',
    minHeight: 17,
    maxHeight: 21,
    fontFamily: Fonts.type.black,
    color: Colors.sterlingIron,
  },
  otherInfoText: {
    fontFamily: Fonts.type.light,
    height: '23%',
    minHeight: 17,
    maxHeight: 22,
    fontSize: Scaled.fontSize.h10,
    paddingBottom: 3,
    color: Colors.dimmedText,
  },
});
