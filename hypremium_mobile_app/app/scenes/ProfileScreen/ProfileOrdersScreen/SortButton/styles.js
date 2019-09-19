import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  sortText: {
    color: '#A8A8A8',
    fontFamily: Fonts.type.black,
    marginHorizontal: 2,
    fontSize: 16,
  },
  image: {
    width: 10,
    height: 10,
    tintColor: '#A8A8A8',
    marginHorizontal: 6,
  },
});
