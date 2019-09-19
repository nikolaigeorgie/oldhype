import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled } from '../../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  absoluteBackgroundContainer: {
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    top: 0,
    zIndex: 4,
  },
  blurredBackground: {
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: -1,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    top: 0,
  },
  container: {
    borderRadius: BORDER_RADIUS,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  separator: { flex: 3 },
  topViewContainer: {
    zIndex: 1,
    backgroundColor: 'transparent',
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
  hypremiumLabel: {
    ...ApplicationStyles.onBoardingLogo,
  },
});
