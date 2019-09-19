import { StyleSheet } from 'react-native';
import { Scaled, ApplicationStyles, Colors } from '../../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  container: {
    ...ApplicationStyles.baseShadow,
    marginVertical: Scaled.screen.width * 0.02,
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    backgroundColor: Colors.white,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
  },
  image: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH * 0.8,
  },
});
