import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../themes';

const { width } = Scaled.screen;

export default StyleSheet.create({
  brandListItem: {
    height: width / 6,
    width: width / 6,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    borderRadius: width / 15,
    marginHorizontal: width / 28,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
