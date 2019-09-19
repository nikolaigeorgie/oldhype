import { StyleSheet } from 'react-native';
import { Scaled, Colors, Fonts } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 50,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h6,
  },
  buttonText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
});
