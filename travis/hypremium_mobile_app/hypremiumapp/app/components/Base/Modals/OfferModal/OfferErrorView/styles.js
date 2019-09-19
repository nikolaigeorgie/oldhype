import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
    top: 0,
    left: 0,
    zIndex: 0,
    right: 0,
  },
  imageContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 85,
    width: 85,
    marginTop: '18%',
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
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
    height: '70%',
    lineHeight: 25,
  },
});
