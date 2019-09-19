import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
  },
  cardContainer: {
    flex: 1,
    width: Scaled.screen.width,
    alignItems: 'center',
    alignSelf: 'center',
    top: ifIphoneX('11%') || '7%',
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Fonts.size.h6,
  },
  descriptionText: {
    textAlign: 'center',
    fontFamily: Fonts.type.base,
    fontSize: Fonts.size.regular,
    marginTop: '5%',
  },
  buttonContainer: {
    top: '8%',
  },
});
