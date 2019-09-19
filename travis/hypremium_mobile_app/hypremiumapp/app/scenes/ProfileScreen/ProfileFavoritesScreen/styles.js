import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  addItemsButton: {
    marginHorizontal: '15%',
    marginVertical: 5,
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingVertical: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 1.0,
    width: '70%',
  },
  addItemsButtonText: {
    fontFamily: Fonts.type.black,
    color: 'black',
    fontSize: Scaled.fontSize.h9,
  },
  loaderContainer: {
    height: '100%',
    width: '30%',
    alignSelf: 'center',
  },
});
