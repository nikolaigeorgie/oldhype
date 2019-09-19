import { StyleSheet } from 'react-native';
import { Scaled, Colors, ApplicationStyles } from '../../../../../themes';
import Fonts from '../../../../../themes/Fonts';

export default StyleSheet.create({
  socialSecurityPhone: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  socialSecurityPhoneImage: { height: '80%' },
  bottomContent: {
    flex: 0.4,
    paddingTop: 10,
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
    justifyContent: 'space-around',
  },
  bottomContentTextWrapper: {
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '20%',
  },
  bottomContentLayout: { flex: 2, alignItems: 'center' },
  buttonContainer: {
    marginTop: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
  },
  skipButtonStyle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
    marginTop: Scaled.screen.width * 0.07,
  },
  whiteBorderButton: {
    width: '90%',
    height: '20%',
    minHeight: 40,
    maxHeight: 60,
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: 5,
    justifyContent: 'center',
    marginBottom: 5,
    ...ApplicationStyles.baseBottomShadow,
  },
  whiteBorderButtonText: {
    letterSpacing: 2,
    color: Colors.white,
  },
});
