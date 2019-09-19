import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  horizontalPagingView: {
    height: Scaled.screen.height,
    width: Scaled.screen.width,
  },
  viewContainer: {
    marginTop: ifIphoneX(Scaled.screen.width / 4.5, Scaled.screen.width / 7),
    height: '100%',
    width: '100%',
  },
  cardFormContainer: {
    marginTop: Scaled.screen.width / 7,
  },
});
