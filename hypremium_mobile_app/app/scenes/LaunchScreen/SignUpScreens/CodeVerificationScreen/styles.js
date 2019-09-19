import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';
import ApplicationStyles from '../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  logoImage: {
    height: Scaled.screen.width * 0.3,
    width: Scaled.screen.width * 0.3,
    alignSelf: 'center',
  },
  logoContainer: {
    alignSelf: 'center',
    flex: 0.2,
  },
  headerContainer: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 30,
  },
  hyprText: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Scaled.fontSize.h5,
  },
  mainContainer: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  digitContainer: {
    flexDirection: 'row',
    width: '100%',
    height: Scaled.screen.width / 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Scaled.screen.width / 15,
    zIndex: 1,
    paddingHorizontal: Scaled.screen.width / 20,
  },
  hyphenTextContainer: {
    width: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hyphenText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h2,
  },
  loadingContainer: {
    width: '100%',
    height: Scaled.screen.width / 6,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: Scaled.screen.width / 15,
  },
  hiddenTextInput: {
    position: 'absolute',
    backgroundColor: 'transparent',
    zIndex: 1,
    color: 'transparent',
    width: '100%',
    height: '100%',
  },
  buttonContainer: {
    width: '90%',
    alignSelf: 'center',
  },
});
