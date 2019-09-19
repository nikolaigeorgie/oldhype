import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../themes/index';

export default StyleSheet.create({
  title: {
    flex: 1,
    fontFamily: Fonts.type.helvetica,
    color: Colors.white,
    fontSize: 50,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 40,
    marginHorizontal: 20,
    letterSpacing: -2,
  },
  h1: {
    color: Colors.steel,
    marginHorizontal: 30,
    lineHeight: 14,
  },
  div: {
    color: Colors.steel,
    lineHeight: 14,
    marginHorizontal: 30,
    textAlign: 'justify',
  },
});
