import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts } from '../../../themes';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  loaderContainer: {
    height: Scaled.screen.height,
    width: Scaled.screen.width * 0.2,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
