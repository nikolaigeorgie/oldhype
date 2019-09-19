import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    width: '100%',
    height: '100%',
    ...ifIphoneX({
      marginTop: Scaled.screen.width * 0.15,
    }),
  },
});
