import { StyleSheet, Dimensions } from 'react-native';
import { ApplicationStyles, Fonts } from '../../../../themes/index';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '88%',
    height: SCREEN_HEIGHT > 670 ? '45%' : '60%',
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
    borderRadius: 10,
    padding: 10,
    overflow: 'hidden',
    maxWidth: 300,
  },
  textContainer: {
    flex: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  headerText: {
    fontFamily: Fonts.type.heavy,
    textAlign: 'center',
    fontSize: 23,
    marginBottom: 10,
  },
  explanationText: {
    fontFamily: Fonts.type.base,
    fontSize: 15,
    textAlign: 'center',
  },
  buttonContainer: {
    flex: 4,
    justifyContent: 'space-between',
    top: 10,
    alignItems: 'center',
  },
  greenCheckContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: -15,
  },
  confirmationTextContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
  successButtonContainer: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
