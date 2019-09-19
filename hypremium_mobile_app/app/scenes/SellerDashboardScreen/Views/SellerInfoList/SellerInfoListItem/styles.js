import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  container: {
    backgroundColor: Colors.HDarkestGray,
    borderWidth: 0.5,
    borderColor: Colors.white,
    borderRadius: 5,
    marginHorizontal: 5,
    height: Scaled.screen.width / 5,
    width: Scaled.screen.width / 3,
  },
  section: {
    flex: 2,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: '7%',
  },
  title: {
    color: Colors.white,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
  },
  value: {
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h7,
  },
});
