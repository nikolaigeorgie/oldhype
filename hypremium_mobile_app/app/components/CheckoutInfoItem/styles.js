import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../themes';

const { width } = Scaled.screen;
const textFieldWidth = width / 1.18;
const textFieldHeight = width / 7;

export default StyleSheet.create({
  headerStyle: {
    marginLeft: width * 0.08,
    marginTop: ifIphoneX(30) || width * 0.05,
    fontSize: Scaled.fontSize.h8,
    marginBottom: width * 0.01,
    fontFamily: Fonts.type.heavy,
  },
  optionButton: {
    borderRadius: 12,
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    height: textFieldHeight,
    width: textFieldWidth,
    alignSelf: 'center',
    backgroundColor: 'white',
  },
  statusText: {
    position: 'absolute',
    top: width * 0.04,
    left: width * 0.037,
    fontSize: Scaled.fontSize.h7,
    fontWeight: '500',
    fontFamily: Fonts.type.base,
  },
  statusContainer: {
    flex: 1,
  },
});
