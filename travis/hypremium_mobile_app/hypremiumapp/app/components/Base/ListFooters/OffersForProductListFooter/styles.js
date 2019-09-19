import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width / 2,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  loaderContainer: {
    width: '20%',
    alignSelf: 'center',
  },
  text: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
});
