import { StyleSheet } from 'react-native';
import { isIphoneX } from 'react-native-iphone-x-helper';
import { Scaled, Colors, Fonts } from '../../../../../themes';

const MODAL_HEIGHT_WITH_TEXT_INPUT = isIphoneX()
  ? Scaled.screen.height / 4
  : Scaled.screen.height / 3.5;

export default StyleSheet.create({
  container: {
    backgroundColor: Colors.modalBG,
    width: '73%',
    borderRadius: 10,
    overflow: 'hidden',
    opacity: 0.97,
    maxWidth: 270,
  },
  containsTextInputContainer: {
    height: MODAL_HEIGHT_WITH_TEXT_INPUT,
    paddingTop: 20,
    marginBottom: Scaled.screen.height / 3.5,
  },
  textContainer: {
    flex: 3,
    backgroundColor: Colors.modalBG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: Scaled.fontSize.h8,
    fontFamily: Fonts.type.system,
    letterSpacing: -0.1,
  },
  headerSubtitle: {
    textAlign: 'center',
    width: '90%',
    marginTop: '3%',
    marginBottom: '3%',
    top: '3%',
    fontFamily: Fonts.type.system,
    fontWeight: 'normal',
    fontSize: Scaled.fontSize.h10,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: Colors.modalBG,
  },
  cancelButton: {
    borderTopWidth: 0.7,
    borderLeftWidth: 0.7,
    borderColor: Colors.HMediumGray,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButton: {
    borderTopWidth: 0.7,
    borderLeftWidth: 0.7,
    borderColor: Colors.HMediumGray,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okButton: {
    borderTopWidth: 0.7,
    borderLeftWidth: 0.7,
    borderColor: Colors.HMediumGray,
    flex: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: Fonts.type.system,
    fontSize: Scaled.fontSize.h8,
    color: Colors.HDarkGray,
  },
  confirmText: {
    textAlign: 'center',
    fontFamily: Fonts.type.system,
    fontWeight: 'bold',
    color: Colors.HDarkGray,
    fontSize: Fonts.size.regular,
  },
  okText: {
    textAlign: 'center',
    fontFamily: Fonts.type.system,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h8,
  },
  successAnimationContainer: {
    position: 'absolute',
    width: '30%',
    height: '30%',
    top: 10,
    alignItems: 'center',
    alignSelf: 'center',
  },
});
