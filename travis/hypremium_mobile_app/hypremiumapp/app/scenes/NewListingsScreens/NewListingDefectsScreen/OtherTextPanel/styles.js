import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  otherTextInput: {
    height: 100,
    width: '100%',
    margin: 20,
    padding: 20,
  },
  charactersRemainingText: {
    textAlign: 'right',
    width: '100%',
    fontSize: 12,
    fontFamily: Fonts.type.base,
    paddingRight: 20,
    marginBottom: 50,
  },
});
