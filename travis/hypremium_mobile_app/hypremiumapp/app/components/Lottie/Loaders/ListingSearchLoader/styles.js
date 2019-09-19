import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Scaled } from '../../../../themes';

const cardHeight = Scaled.screen.width * 0.82;

export default StyleSheet.create({
  container: {
    alignSelf: 'center',
    shadowColor: '#ccc',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowRadius: 7,
    shadowOpacity: 0.8,
    borderRadius: 10,
    backgroundColor: 'white',
    width: Scaled.screen.width * 0.8,
    height: ifIphoneX(336) || cardHeight,
    overflow: 'hidden',
  },
  animation: {
    height: '100%',
    width: '100%',
    flex: 1,
  },
});
