import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    marginTop: Scaled.settingsNavBarHeight.height - 10,
    width: '90%',
    alignSelf: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
  },
  revealPasswordText: {
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    fontFamily: Fonts.type.base,
  },
  buttonContainer: {
    marginTop: Scaled.screen.width / 20,
  },
});
