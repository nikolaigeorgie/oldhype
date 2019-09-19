import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, ApplicationStyles, Scaled, Colors } from '../../../themes';

export default StyleSheet.create({
  container: {
    height: Scaled.screen.height * 0.125,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: 'transparent',
    zIndex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '7%',
    top: ifIphoneX('10.8%') || '5.4%',
  },
  logo: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Fonts.size.h4,
  },
  skipText: {
    color: Colors.cement,
    fontFamily: Fonts.type.base,
    fontSize: Fonts.size.medium,
  },
});
