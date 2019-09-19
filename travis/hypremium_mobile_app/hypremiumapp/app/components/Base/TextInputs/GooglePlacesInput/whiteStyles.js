import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Scaled,
  Colors,
  Fonts,
} from '../../../../themes/index';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  textInputContainer: {
    borderColor: Colors.white,
    borderBottomWidth: 0,
    borderTopWidth: 0,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    shadowOffset: {
      width: 0.5,
      height: 0,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    width: '82%',
    alignSelf: 'center',
    height: Scaled.screen.width * 0.13,
  },
  textInput: {
    marginLeft: Scaled.screen.width * 0.01,
    bottom: Scaled.screen.width * 0.01,
    color: '#5d5d5d',
    height: Scaled.screen.width * 0.13,
    backgroundColor: Colors.white,
    fontSize: Scaled.fontSize.h8,
    fontFamily: Fonts.type.medium,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    height: Scaled.screen.width * 0.13,
    alignItems: 'center',
  },
  description: {
    fontFamily: Fonts.type.medium,
    height: '100%',
    width: '100%',
  },
  searchIcon: {
    width: Scaled.screen.width * 0.05,
    height: Scaled.screen.width * 0.05,
    alignSelf: 'center',
    marginRight: '5%',
    tintColor: '#d3d3d3',
  },
});
