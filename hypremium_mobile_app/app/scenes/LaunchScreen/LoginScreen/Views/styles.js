import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../../themes';

const VERTICAL_MARGIN = Scaled.screen.width / 15;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: Scaled.screen.height * 0.2, // navbar height
  },
  innerContainer: {
    paddingHorizontal: Scaled.screen.width / 15,
  },
  signInButtonsContainer: {
    marginTop: VERTICAL_MARGIN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButton: {
    width: Scaled.screen.width - Scaled.screen.width / 10,
    alignSelf: 'center',
    height: Scaled.screen.width / 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: VERTICAL_MARGIN,
    backgroundColor: Colors.white,
    borderRadius: 5,
    ...ApplicationStyles.lightButtonShadow,
  },
  loginButtonText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  forgotCredentialsButton: {
    position: 'absolute',
    bottom: 15,
    right: Scaled.screen.width / 15,
  },
  forgotText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
});
