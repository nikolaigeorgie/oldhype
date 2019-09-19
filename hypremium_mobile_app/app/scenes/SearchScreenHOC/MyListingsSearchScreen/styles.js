import { StyleSheet } from 'react-native';
import Scaled from '../../../themes/Scaled';
import Fonts from '../../../themes/Fonts';
import Colors from '../../../themes/Colors';

export default StyleSheet.create({
  container: {
    top: Scaled.settingsNavBarHeight.height,
    flex: 1,
    paddingBottom: 10,
  },
  countView: {
    position: 'absolute',
    paddingHorizontal: Scaled.screen.width * 0.06,
    zIndex: 1,
  },
  countHeaderText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h5,
  },
  countText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
  flatListContainer: {
    top: Scaled.screen.width * 0.2,
    paddingBottom: Scaled.settingsNavBarHeight.height * 2,
    paddingHorizontal: Scaled.screen.width * 0.06,
  },
});
