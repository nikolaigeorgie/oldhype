import { StyleSheet } from 'react-native';
import { ApplicationStyles } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupContainer: {
    width: '88%',
    height: '60%',
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
    borderRadius: 10,
    padding: 10,
    overflow: 'hidden',
    maxHeight: 390,
  },
});
