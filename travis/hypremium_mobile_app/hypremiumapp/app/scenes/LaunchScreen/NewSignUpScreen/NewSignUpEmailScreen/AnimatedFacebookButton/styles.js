import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../../themes';

export default StyleSheet.create({
  containerView: {
    width: '100%',
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
  },
  touchableArea: {
    flex: 1,
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'absolute',
    height: '100%',
    justifyContent: 'center',
    right: 38,
  },
  facebookText: {
    fontFamily: Fonts.type.medium,
    fontSize: 16,
    textAlign: 'left',
  },
  nextText: {
    fontFamily: Fonts.type.base,
    textAlign: 'center',
    fontSize: 12,
    letterSpacing: 1,
  },
  image: {
    position: 'absolute',
    height: 17,
    width: 17,
  },
});
