import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../themes';

export default StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: Scaled.screen.height * 0.04,
    marginHorizontal: Scaled.screen.width * 0.06,
    marginBottom: Scaled.screen.width * 0.02,
    flexDirection: 'row',
  },
  sectionStaticHeader: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h7,
  },
});
