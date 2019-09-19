import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

const CARD_WIDTH = Scaled.screen.width * 0.85;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  shadowContainer: {
    alignSelf: 'center',
    width: Scaled.screen.width,
    height: CARD_HEIGHT,
    ...ApplicationStyles.bottomLightShadow,
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
