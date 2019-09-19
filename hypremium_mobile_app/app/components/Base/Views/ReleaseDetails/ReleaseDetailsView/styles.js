import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'center',
  },
  name: {
    color: 'white',
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h4,
    paddingLeft: Scaled.screen.width * 0.05,
    paddingRight: Scaled.screen.width * 0.05,
  },
  footerDetails: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: Scaled.screen.width,
    paddingHorizontal: Scaled.screen.width * 0.05,
  },
  linearGradient: {
    backgroundColor: 'red',
  },
});
