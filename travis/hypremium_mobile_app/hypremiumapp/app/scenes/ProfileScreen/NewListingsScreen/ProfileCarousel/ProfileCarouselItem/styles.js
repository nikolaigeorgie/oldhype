import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  currentItemContainer: {
    width: '87%',
    height: '110%',
    backgroundColor: 'white',
    justifyContent: 'center',
    borderRadius: 12,
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
  },
  itemText: {
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h5,
  },
  blurredView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
