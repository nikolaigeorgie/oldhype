import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  textInputContainer: {
    borderBottomWidth: 0,
    borderColor: '#fff',
    borderTopWidth: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    borderRadius: 10,
    shadowOffset: {
      width: 0.5,
      height: 0,
    },
    shadowColor: '#fff',
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    width: '82%',
    alignSelf: 'center',
    height: Scaled.screen.width * 0.13,
  },
  textInput: {
    height: Scaled.screen.width * 0.13,
    color: '#fff',
    backgroundColor: 'transparent',
    fontSize: Scaled.fontSize.h8,
    fontFamily: Fonts.type.medium,
  },
  description: {
    color: '#fff',
    fontFamily: Fonts.type.medium,
    height: '100%',
    width: '100%',
  },
  searchIcon: {
    width: Scaled.screen.width * 0.05,
    height: Scaled.screen.width * 0.05,
    alignSelf: 'center',
    marginRight: '5%',
    tintColor: 'white',
  },
});
