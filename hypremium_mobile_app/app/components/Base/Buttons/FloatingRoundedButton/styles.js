import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../.././../themes';

const BUTTON_WIDTH = Scaled.screen.width / 2.8;

export default StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    width: BUTTON_WIDTH,
    height: BUTTON_WIDTH / 3.2,
    borderRadius: BUTTON_WIDTH * 0.13,
    ...ApplicationStyles.baseBottomShadow,
  },
  text: {
    alignSelf: 'center',
    color: Colors.white,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
  },
});
