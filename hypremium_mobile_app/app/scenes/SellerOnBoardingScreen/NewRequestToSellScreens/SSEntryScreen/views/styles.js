import { StyleSheet } from 'react-native';
import Scaled from '../../../../../themes/Scaled';

export default StyleSheet.create({
  socialSecurityInputWrapper: {
    flex: 2.6,
    justifyContent: 'flex-start',
    width: '100%',
  },
  inputRef: {
    color: 'transparent',
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  digitEntryFlexWrapper: {
    flex: Scaled.isIphoneSE ? 0.2 : 0.26,
    justifyContent: 'center',
  },
  buttonsFlexWrapper: {
    flex: Scaled.isIphoneSE ? 0.1 : 0.2,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  buttonContainer: {
    width: '80%',
    alignSelf: 'center',
  },
  screenWrapper: {
    flex: 1,
  },
  skipButtonStyle: {
    width: '100%',
    height: '30%',
    marginTop: Scaled.screen.width * 0.07,
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: 5,
    justifyContent: 'center',
  },
});
