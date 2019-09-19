import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Scaled } from '../../../../../themes';

const DIAMETER = 40;
const BUTTON_BORDER = Scaled.screen.width / 40;

export default StyleSheet.create({
  mainContainer: {
    height: DIAMETER,
    width: DIAMETER,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BUTTON_BORDER,
    backgroundColor: Colors.white,
    ...ApplicationStyles.lightButtonShadow,
  },
  image: {
    height: DIAMETER / 1.5,
    width: DIAMETER / 1.5,
  },
  google: {
    height: DIAMETER / 1.25,
    width: DIAMETER / 1.25,
  },
  facebook: {
    height: DIAMETER / 1.5,
    width: DIAMETER / 1.5,
  },
  touchId: {
    height: DIAMETER / 1.35,
    width: DIAMETER / 1.35,
  },
  faceId: {
    height: DIAMETER / 1.6,
    width: DIAMETER / 1.6,
  },
});
