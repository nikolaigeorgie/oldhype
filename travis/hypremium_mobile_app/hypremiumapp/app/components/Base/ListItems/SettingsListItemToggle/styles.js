import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: Scaled.screen.width / 9.5,
    paddingHorizontal: 20,
  },
  text: {
    fontFamily: Fonts.type.black,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h9,
  },
  notActiveText: {
    fontFamily: Fonts.type.black,
    color: Colors.HLighterGray,
    fontSize: Scaled.fontSize.h9,
  },
  image: {
    height: 12,
    width: 12,
    tintColor: '#8e8f97',
  },
});
