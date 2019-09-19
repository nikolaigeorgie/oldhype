import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../../../../../themes/index';

export default StyleSheet.create({
  buttonContainer: {
    flex: 1,
    backgroundColor: 'white',
    height: ifIphoneX('55%') || '65%',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: '3%',
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    borderRadius: 15,
  },
  text: {
    fontSize: Scaled.fontSize.h9,
    color: Colors.fallout,
    fontWeight: '600',
    fontFamily: Fonts.type.base,
  },
  textDisabled: {
    fontSize: Scaled.fontSize.h9,
    color: 'rgba(0, 0, 0, 0.3)',
    fontWeight: '600',
    fontFamily: Fonts.type.base,
  },
});
