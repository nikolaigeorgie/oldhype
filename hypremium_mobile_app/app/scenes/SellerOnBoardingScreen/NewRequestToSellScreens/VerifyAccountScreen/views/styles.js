import { StyleSheet } from 'react-native';
import {
  Fonts,
  Colors,
  Scaled,
  ApplicationStyles,
} from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: { top: Scaled.navBarOffset, flex: 1 },
  headerWrapper: { flex: 0.2, marginHorizontal: '5%', marginTop: '2%' },
  headerText: {
    fontSize: Fonts.size.h3,
    fontFamily: Fonts.type.bold,
  },
  blurbText: {
    fontSize: Fonts.size.h10,
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
  },
  hypremiumPhoneWrapper: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  hypremiumPhone: {
    height: '86%',
  },
  authImage: {
    width: Scaled.screen.width * 0.15,
    height: Scaled.screen.width * 0.15,
    marginVertical: 10,
  },
  fixedBottomModal: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'white',
    height: '50%',
    width: '100%',
    ...ApplicationStyles.topBorderShadow,
  },
  bottomModalFlexWrapper: { flex: 1, justifyContent: 'center' },
  bottomTextWrapper: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '5%',
  },
  bottomModalBlurb: {
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomModalHeader: {
    fontSize: Fonts.size.h7,
    fontFamily: Fonts.type.heavy,
    color: Colors.black,
  },
  centerText: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  buttonStyle: {
    width: '90%',
    height: '30%',
    backgroundColor: 'black',
    alignItems: 'center',
    borderRadius: 5,
    justifyContent: 'center',
  },
  buttonContainer: {
    flex: 3,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  skipButtonStyle: {
    width: '90%',
    top: '15%',
    alignItems: 'center',
    borderRadius: 5,
    justifyContent: 'center',
  },
  buttonText: {
    letterSpacing: 2,
    color: Colors.white,
  },
});
