import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../themes';

const BOTTOM_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.4) || Scaled.screen.width * 0.3;

export default StyleSheet.create({
  wrapper: { flex: 1 },
  containerView: {
    flex: 1,
  },
  profileCarouselContainer: { flex: 3.8, bottom: BOTTOM_OFFSET },
  navBarContainer: { zIndex: 1 },
});
