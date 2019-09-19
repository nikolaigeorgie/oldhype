import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: Scaled.navBarOffset,
    zIndex: 3,
    resizeMode: 'contain',
    tintColor: Colors.black,
    alignSelf: 'center',
    left: Scaled.screen.width * 0.06,
    height: 20,
    width: 20,
  },
  image: {
    height: '100%',
    width: '100%',
    tintColor: Colors.black,
    resizeMode: 'contain',
  },
});
