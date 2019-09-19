import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.85;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  shadowContainer: {
    flex: 1,
    marginVertical: Scaled.screen.width * 0.035,
    alignSelf: 'center',
    justifyContent: 'center',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowRadius: 5.0,
    shadowOpacity: 1,
    shadowColor: Colors.HMediumGray,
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
