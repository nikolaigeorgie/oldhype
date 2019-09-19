import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../../../themes';

export default StyleSheet.create({
  /* requires longer container than the base textContainer styling */
  textContainer: {
    flex: 5,
  },
  text: {
    fontFamily: Fonts.type.medium,
    color: '#878787',
    fontSize: 12,
  },
});
