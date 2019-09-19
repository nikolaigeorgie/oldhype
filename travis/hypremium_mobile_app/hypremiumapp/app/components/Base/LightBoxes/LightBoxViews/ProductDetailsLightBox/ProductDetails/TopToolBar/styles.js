import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../../../themes';

export default StyleSheet.create({
  container: {
    zIndex: 1,
    justifyContent: 'center',
  },
  checkoutContainer: {
    flex: 1,
  },
  priceConfirmation: {
    flex: 1,
  },
  closeButtonImage: {
    tintColor: 'black',
    height: 18,
    width: 18,
  },
  brandLogoImage: {
    height: Scaled.screen.width * 0.15,
    width: Scaled.screen.width * 0.15,
    maxWidth: 45,
  },
  backArrowIcon: {
    tintColor: 'black',
    height: 15,
    width: 25,
  },
});
