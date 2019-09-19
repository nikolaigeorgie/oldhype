import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  text: {
    paddingHorizontal: '10%',
    fontFamily: Fonts.type.medium,
    fontSize: 12,
    textAlign: 'center',
    bottom: 10,
  },
  description: {
    paddingHorizontal: '10%',
    fontFamily: Fonts.type.light,
    fontSize: 12,
    textAlign: 'center',
    bottom: 10,
    lineHeight: 20,
  },
});
