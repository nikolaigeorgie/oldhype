import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    paddingTop: Scaled.settingsNavBarHeight.height,
    width: '90%',
    alignSelf: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 5,
  },
  buttonContainer: {
    paddingTop: Scaled.screen.width / 15,
  },
  imageTextBlurb: {
    color: Colors.HMediumGray,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    marginTop: Scaled.screen.height * 0.018,
    alignSelf: 'center',
  },
});
