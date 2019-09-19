import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainButtonsContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: Scaled.screen.width * 0.085,
    marginTop: Scaled.screen.width * 0.1,
  },
  blurbTextContainer: {
    alignItems: 'center',
    bottom: Scaled.screen.width * 0.12,
  },
  logo: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Scaled.fontSize.h4,
    top: Scaled.screen.width * 0.18,
  },
  notRegisteredText: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.base,
    color: Colors.dimmedText,
    fontWeight: '500',
  },
  horizontalLine: {
    width: '70%',
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    marginTop: 31,
    marginBottom: 30,
  },
  ppAndTosContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
});
