import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

const ADDITIONAL_TOP_PADDING = 7;
const ARROW_SIZE = 20;

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: '5%',
    top: Scaled.navBarOffset + ADDITIONAL_TOP_PADDING,
    zIndex: 10,
  },
  hypremiumContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hypremiumLogo: {
    color: Colors.white,
    ...ApplicationStyles.onBoardingLogo,
    fontFamily: Fonts.type.helveticaBold,
    fontSize: Scaled.fontSize.h6,
  },
  stripeBadge: {
    height: Scaled.screen.height / 36.9,
    width: Scaled.screen.width / 3.72,
  },
  backContainer: {
    zIndex: 2,
  },
  backArrow: {
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    marginRight: ARROW_SIZE / 2,
    tintColor: Colors.white,
  },
});
