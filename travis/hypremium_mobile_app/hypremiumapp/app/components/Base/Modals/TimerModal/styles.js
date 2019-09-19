import { StyleSheet } from 'react-native';
import { ApplicationStyles } from '../../../../themes/index';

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
    overflow: 'hidden',
    maxHeight: 390,
  },
  countdownContainer: {
    width: '93%',
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
    height: '6%',
    borderRadius: 5,
    marginTop: -60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
