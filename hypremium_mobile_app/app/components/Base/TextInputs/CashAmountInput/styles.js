import { StyleSheet, Dimensions } from 'react-native';
import { Fonts, Colors } from '../../../../themes/index';

const { height } = Dimensions.get('window');
const dollarBottom = height > 600 ? 10 : 4;
const cursorHeight = height > 600 ? 43 : 35;

export default StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginLeft: -20, // to center; length of the currency symbol
  },
  currency: {
    fontFamily: Fonts.type.medium,
    color: '#3B3B3B',
    bottom: dollarBottom,
  },
  digit: {
    color: '#3B3B3B',
    fontFamily: Fonts.type.medium,
    letterSpacing: 0.19,
  },
  placeholder: {
    color: Colors.disabledText,
  },
  textInput: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    fontSize: cursorHeight,
    backgroundColor: 'transparent',
  },
});
