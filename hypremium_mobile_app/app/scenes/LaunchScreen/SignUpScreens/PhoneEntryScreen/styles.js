import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes/index';
import ApplicationStyles from '../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    justifyContent: 'flex-start',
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
  textInputContainer: {
    flex: 0.5,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  TEMP_TEXT_INPUT: {
    width: '70%',
    height: Scaled.screen.width / 6,
    backgroundColor: Colors.silver,
    fontFamily: Fonts.type.medium,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h7,
    borderRadius: Scaled.screen.width / 50,
    marginBottom: Scaled.screen.width / 15,
  },
  logoContainer: {
    flex: 0.2,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  logoImage: {
    width: Scaled.screen.width * 0.3,
    height: Scaled.screen.width * 0.3,
  },
  buttonContainer: {
    width: '90%',
    alignSelf: 'center',
  },
});
