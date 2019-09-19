import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    width: '100%',
    padding: 20,
  },
  buttonContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '100%',
    height: 50,
    paddingLeft: 20,
  },
  text: {
    fontFamily: Fonts.type.base,
    fontWeight: '400',
    fontSize: 14,
  },
});
