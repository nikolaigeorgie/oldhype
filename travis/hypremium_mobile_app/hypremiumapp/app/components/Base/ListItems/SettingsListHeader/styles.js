import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    maxHeight: 100,
    height: 50,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  itemsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  leftPortion: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  rightPortion: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  text: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  image: {
    height: 25,
    width: 25,
    marginRight: 10,
  },
  line: {
    height: 1,
    backgroundColor: '#f1f1f1',
    width: '100%',
  },
});
