import { StyleSheet } from 'react-native';
import { Fonts } from '../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  imageContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 65,
    width: 65,
  },
  textContainer: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  headerText: {
    fontFamily: Fonts.type.base,
    fontSize: 30,
    fontWeight: '600',
    marginBottom: 20,
  },
  textBlurb: {
    fontFamily: Fonts.type.base,
    fontSize: 18,
    fontWeight: '400',
  },
  bottomButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
