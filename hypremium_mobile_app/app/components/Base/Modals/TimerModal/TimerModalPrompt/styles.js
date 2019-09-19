import { StyleSheet } from 'react-native';
import { ApplicationStyles, Fonts } from '../../../../../themes/index';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupContainer: {
    width: '88%',
    height: '55%',
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
    borderRadius: 10,
    padding: 10,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 75,
    width: 75,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: '4%',
  },
  headerText: {
    fontFamily: Fonts.type.heavy,
    fontSize: 20,
    marginBottom: 10,
  },
  explanationText: {
    fontFamily: Fonts.type.base,
    fontSize: 12,
    textAlign: 'center',
  },
  buttonContainer: {
    flex: 0.9,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countdownContainer: {
    width: '93%',
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
    height: '6%',
    borderRadius: 5,
    marginTop: '-20%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSpacer: { flex: 0.8 },
});
