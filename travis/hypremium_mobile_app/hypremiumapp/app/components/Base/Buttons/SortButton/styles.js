import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
    color: 'rgba(150, 150, 150, 0.7)',
    marginLeft: Scaled.screen.width * 0.01,
  },
  downArrow: {
    tintColor: 'rgba(150, 150, 150, 0.7)',
    height: Scaled.screen.width * 0.03,
    width: Scaled.screen.width * 0.03,
    marginTop: Scaled.screen.width * 0.006,
    marginLeft: Scaled.screen.width * 0.01,
  },
});
