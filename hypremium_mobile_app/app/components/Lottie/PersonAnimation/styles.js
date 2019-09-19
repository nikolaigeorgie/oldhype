import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../themes';

const { width } = Scaled.screen;
const TOP_MARGIN = ifIphoneX(width * 0.15) || width * 0.09;

export default StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    height: Scaled.screen.width * 0.2,
    width: Scaled.screen.width * 0.2,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: TOP_MARGIN,
    marginBottom: Scaled.screen.height * 0.04,
  },
});
