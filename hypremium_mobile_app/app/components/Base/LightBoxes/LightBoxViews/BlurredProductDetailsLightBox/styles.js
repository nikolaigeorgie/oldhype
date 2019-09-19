import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled } from '../../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  absoluteBackgroundContainer: {
    height: Scaled.screen.height,
    width: Scaled.screen.width,
    zIndex: 4,
    top: 0,
    left: 0,
    right: 0,
  },
  blurredBackground: {
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: -1,
    bottom: 0,
    backgroundColor: 'white',
    top: 0,
  },
  container: {
    borderRadius: BORDER_RADIUS,
  },
  scrollContainer: {
    flex: 1,
  },
  separator: { flex: 3 },
  topViewContainer: {
    zIndex: 1,
    height: Scaled.screen.height,
    width: Scaled.screen.width,
  },
  imageContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    zIndex: -1,
    left: 0,
    top: 0,
  },
  imageCarousalContainer: {
    alignSelf: 'center',
    marginTop: Scaled.screen.width * 0.05,
    height: Scaled.screen.width * 0.63,
    width: Scaled.screen.width,
  },
  closeImage: {
    height: Scaled.screen.width * 0.07,
    width: Scaled.screen.width * 0.07,
  },
  topBarContainer: {
    flex: 2,
    height: Scaled.screen.width * 0.63,
    alignItems: 'flex-end',
    right: Scaled.screen.width * 0.06,
    top: Scaled.screen.width * 0.1,
  },
});
