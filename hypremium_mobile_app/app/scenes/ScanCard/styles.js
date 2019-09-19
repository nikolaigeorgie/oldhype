import { StyleSheet } from 'react-native';
import Colors from '../../themes/Colors';
import Scaled from '../../themes/Scaled';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  closeImage: {
    alignSelf: 'center',
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: Scaled.navBarOffset,
    zIndex: 1,
    right: Scaled.screen.width * 0.06,
    height: Scaled.screen.width * 0.07,
    width: Scaled.screen.width * 0.07,
  },
  cardIOView: {
    flex: 1,
  },
});
