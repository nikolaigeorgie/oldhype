import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  navbarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 1,
    alignItems: 'center',
    height: Scaled.screen.width * 0.07,
  },
  navBarText: {
    fontSize: Scaled.fontSize.h12,
    fontWeight: '300',
    letterSpacing: 3,
    fontFamily: Fonts.type.base,
  },
  whiteTitle: {
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.light,
    color: 'white',
  },
  backImageIcon: {
    height: 20,
    width: 20,
  },
  buttonContainer: {
    flex: 1,
  },
});
