import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled, Fonts, Colors } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: '85%',
    alignSelf: 'center',
  },
  cityStateAndZipContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  thirdContainer: {
    width: '31%',
  },
  addressFillButton: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    textDecorationLine: 'underline',
  },
  toggleButton: {
    position: 'absolute',
    top: ifIphoneX(-Scaled.screen.width / 13.5, -Scaled.screen.width / 28),
    right: 0,
  },
  arrowContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  dropDownArrow: {
    height: 7,
    width: 7,
    tintColor: Colors.black,
    alignSelf: 'center',
  },
});
