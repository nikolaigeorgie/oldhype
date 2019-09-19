import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
  },
  errorImage: {
    height: Scaled.screen.width * 0.2,
    width: Scaled.screen.width * 0.2,
    top: '8%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h5,
    marginBottom: '5.5%',
  },
  explanationText: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    width: '80%',
  },
});
