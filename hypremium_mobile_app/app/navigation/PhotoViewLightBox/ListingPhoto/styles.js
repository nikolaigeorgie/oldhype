import { StyleSheet } from 'react-native';
import { Fonts } from '../../../themes';

export default StyleSheet.create({
  container: {
    // borderRadius: 10,
    // shadowOffset: {
    //   width: 0.5,
    //   height: 2,
    // },
    // shadowRadius: 4.0,
    // shadowOpacity: 0.2,
    // marginHorizontal: 5,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  placeholderTextContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontFamily: Fonts.type.heavy,
    fontSize: 11,
    color: '#A9A9A9',
  },
});
