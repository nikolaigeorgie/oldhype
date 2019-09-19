import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  textFieldContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
  textInput: {
    alignSelf: 'center',
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.0,
    fontFamily: Fonts.type.light,
  },
  darkBackground: {
    backgroundColor: Colors.blackTransparent,
  },
  lightBackground: {
    backgroundColor: Colors.white,
  },
  warningText: {
    position: 'absolute',
    bottom: -Scaled.screen.width * 0.06,
    left: Scaled.screen.width * 0.03,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    color: '#ff0033',
  },
  hashTag: {
    position: 'absolute',
    left: 10,
    zIndex: 1,
    top: 15,
  },
  textFieldContentContainer: { width: '100%' },
  labelContainer: {
    marginBottom: 10,
    marginLeft: 8,
  },
  labelText: {
    fontFamily: Fonts.type.heavy,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h10,
  },
  disabledText: {
    color: Colors.HMediumGray,
  },
  optionalContainer: {
    justifyContent: 'center',
    position: 'absolute',
    right: Scaled.screen.width * 0.05,
    height: '100%',
  },
  optionalText: {
    fontFamily: Fonts.type.light,
    color: 'rgba(0, 0, 0, 0.2)',
  },
});
