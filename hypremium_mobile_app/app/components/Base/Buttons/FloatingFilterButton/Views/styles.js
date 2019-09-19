import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';

const DIAMETER = Scaled.screen.width / 8;
export default StyleSheet.create({
  mainContainer: {
    position: 'absolute',
  },
  touchableContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: DIAMETER,
    height: DIAMETER,
    borderRadius: DIAMETER / 2,
    backgroundColor: Colors.HDarkestGray,
  },
  filterImage: {
    width: '45%',
    height: '45%',
    tintColor: Colors.white,
  },
  countText: {
    fontFamily: Fonts.type.bold,
    color: Colors.white,
    fontSize: Scaled.fontSize.h5,
  },
});
