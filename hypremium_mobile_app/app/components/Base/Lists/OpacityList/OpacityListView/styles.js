import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Scaled } from '../../../../../themes';

const CALCULATED_DIMENSIONS = Scaled.screen.height - Scaled.screen.width;
const marginTop =
  ifIphoneX(Scaled.screen.width * 0.72) || CALCULATED_DIMENSIONS * 0.74 + 50;

export default StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    top: 0,
  },
  flatlist: {
    alignSelf: 'center',
    width: '100%',
  },
  contentContainerStyle: {
    alignSelf: 'center',
    justifyContent: 'center',
    width: '85%',
    marginTop,
  },
});
