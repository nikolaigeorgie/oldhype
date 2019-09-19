import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../../../../../../themes';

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
  brandImageContainer: {
    height: Scaled.screen.width * 0.15,
    width: Scaled.screen.width * 0.15,
    maxWidth: 45,
    borderRadius: Scaled.screen.width / 2,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 0.25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogoImage: {
    height: '100%',
    width: '100%',
  },
  backArrowIcon: {
    tintColor: 'black',
    height: 15,
    width: 25,
  },
});
