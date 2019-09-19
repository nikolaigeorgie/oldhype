import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.settingsNavBarHeight.height * 0.6,
    paddingHorizontal: 20,
    marginTop: Scaled.navBarOffset,
  },
  backButtonContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  backButton: {
    width: Scaled.screen.width * 0.1,
  },
  backButtonImage: {
    height: 20,
    width: 20,
  },
  headerContainer: {
    flex: 3,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: Scaled.fontSize.h4,
    fontFamily: Fonts.type.black,
  },
});
