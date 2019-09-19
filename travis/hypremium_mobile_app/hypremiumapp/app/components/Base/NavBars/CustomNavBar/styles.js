import { StyleSheet } from 'react-native';
import {
  Colors,
  Fonts,
  Scaled,
  ApplicationStyles,
} from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '5%',
    zIndex: 1,
  },
  text: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    textAlign: 'center',
    letterSpacing: 2.4,
    justifyContent: 'center',
  },
  logoText: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Scaled.fontSize.h6,
  },
  white: {
    color: Colors.white,
  },
  imageViewLeft: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    height: '100%',
  },
  imageViewRight: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  leftImage: {
    height: '100%',
    width: '100%',
  },
  titleContainer: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
});
