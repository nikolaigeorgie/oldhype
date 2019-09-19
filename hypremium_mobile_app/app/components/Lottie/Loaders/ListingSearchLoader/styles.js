import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Scaled } from '../../../../themes';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;

const SUB_DIMESIONS = SCREEN_HEIGHT - SCREEN_WIDTH;
const CALCULATED_HEIGHT = SUB_DIMESIONS * 1.5 - Scaled.screen.width * 0.05;
const CARD_HEIGHT = ifIphoneX(SCREEN_HEIGHT / 1.52) || CALCULATED_HEIGHT;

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
    height: CARD_HEIGHT,
    overflow: 'hidden',
  },
  animation: {
    height: '100%',
    width: '100%',
    flex: 1,
  },
});
