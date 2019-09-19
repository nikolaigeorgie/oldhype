import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  textFieldContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    width: '100%',
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: '#bbb',
    shadowOpacity: 1,
    shadowRadius: 4.0,
    shadowOffset: { width: 0.5, height: 2 },
  },
  textInput: {
    width: '100%',
    fontWeight: '900',
  },
  hashTag: {
    position: 'absolute',
    left: 10,
    zIndex: 1,
    top: 15,
    color: '#4A4A4A',
    fontWeight: '900',
  },
  optional: {
    position: 'absolute',
    right: 15,
    zIndex: 1,
    top: 14,
    fontWeight: '500',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: 'rgba(0, 0, 0, 0.2)',
  },
  characterCount: {
    position: 'absolute',
    right: 5,
    bottom: -25,
    fontSize: 13,
    fontWeight: '500',
    fontFamily: Fonts.type.medium,
    color: 'rgba(0, 0, 0, 0.2)',
  },
});
