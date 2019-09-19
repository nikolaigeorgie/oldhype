import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../themes';

export default StyleSheet.create({
  header: {
    position: 'absolute',
    zIndex: 1,
    marginLeft: Scaled.screen.width * 0.07,
  },
  sectionStaticHeader: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h5,
    fontWeight: '500',
  },
});
