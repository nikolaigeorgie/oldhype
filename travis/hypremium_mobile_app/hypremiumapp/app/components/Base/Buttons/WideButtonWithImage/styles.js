import { StyleSheet, Dimensions } from 'react-native';
import { Fonts } from '../../../../themes/index';

const { height } = Dimensions.get('window');

export default StyleSheet.create({
  containerView: {
    width: '100%',
    borderRadius: 12,
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'absolute',
    height: height * 0.02,
    justifyContent: 'center',
  },
  text: {
    fontFamily: Fonts.type.medium,
    paddingLeft: 20,
  },
  image: {
    position: 'absolute',
  },
});
