import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';
import Colors from '../../../../themes/Colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    opacity: 0,
    backgroundColor: Colors.white,
  },
  scrollContainer: {
    height: '100%',
    width: Scaled.screen.width,
    alignSelf: 'center',
  },
});
