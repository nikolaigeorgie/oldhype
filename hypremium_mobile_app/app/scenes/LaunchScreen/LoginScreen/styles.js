import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: { flex: 1 },
  containerView: {
    flex: 1,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  buttonsContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logo: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Scaled.fontSize.h4,
    top: Scaled.screen.width * 0.18,
  },
  notRegisteredText: {
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.light,
    marginBottom: Scaled.screen.height * 0.0549,
    color: Colors.HDarkGray,
  },
  nextButtonContainer: {
    top: Scaled.screen.width * 0.1,
  },
  horizontalLine: {
    width: '70%',
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    top: Scaled.screen.height * 0.041,
    marginBottom: Scaled.screen.height * 0.027,
  },
  fieldsContainerWrapper: {
    flex: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Scaled.screen.width * 0.07,
  },
  fieldsContainer: {
    flex: 1,
    width: '100%',
  },
  facebookButtonContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 100,
  },
});
