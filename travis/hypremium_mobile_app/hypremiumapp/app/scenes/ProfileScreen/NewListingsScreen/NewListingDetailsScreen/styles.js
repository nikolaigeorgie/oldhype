import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
  spinningLoader: { height: '20%', width: 85 },
  scrollContainer: {
    height: Scaled.screen.height * 1.4,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  bottomButton: {
    marginTop: Scaled.screen.width * 0.02,
    marginBottom: Scaled.screen.width * 0.09,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: Scaled.screen.width * 0.6,
    height: Scaled.screen.width * 0.14,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
  contactSupportText: {
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
});
