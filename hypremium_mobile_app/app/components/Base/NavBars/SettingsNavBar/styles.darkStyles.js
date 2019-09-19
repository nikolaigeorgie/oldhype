import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes';

const LOGO_IMAGE_SIDE = Scaled.screen.width / 8;

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.settingsNavBarHeight.height * 0.6,
    paddingHorizontal: 20,
    marginTop: Scaled.navBarOffset,
    backgroundColor: Colors.HDarkestGray,
  },
  buttonsContainer: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    width: Scaled.screen.width * 0.1,
  },
  buttonImage: {
    height: 20,
    width: 20,
    tintColor: Colors.white,
  },
  logoImage: {
    height: LOGO_IMAGE_SIDE,
    width: LOGO_IMAGE_SIDE,
  },
  headerContainer: {
    flex: 3,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: Scaled.fontSize.h4,
    fontFamily: Fonts.type.black,
    color: Colors.white,
  },
  blurbText: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.light,
    color: Colors.white,
    top: Scaled.screen.width * 0.01,
    paddingHorizontal: Scaled.screen.width * 0.05,
    lineHeight: Scaled.screen.width * 0.05,
  },
});
