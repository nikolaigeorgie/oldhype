import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../../themes';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const SUB_DIMESIONS = SCREEN_HEIGHT - SCREEN_WIDTH;
const CALCULATED_HEIGHT = SUB_DIMESIONS * 1.5 - Scaled.screen.width * 0.05;
const CARD_HEIGHT = ifIphoneX(SCREEN_HEIGHT / 1.52) || CALCULATED_HEIGHT;
const CONTAINER_VIEW_WIDTH = SCREEN_WIDTH;
const CONTAINER_WIDTH = ifIphoneX(SCREEN_WIDTH / 1.25) || SCREEN_WIDTH / 1.35;

export default StyleSheet.create({
  wrapper: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: CONTAINER_VIEW_WIDTH,
    marginTop: Scaled.screen.height * 0.03,
  },
  container: {
    alignSelf: 'center',
    height: CARD_HEIGHT,
    width: CONTAINER_WIDTH,
    borderRadius: (Scaled.screen.width * 0.05) / 2,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowRadius: 6,
    marginTop: Scaled.screen.height * 0.03,
    shadowOpacity: 0.9,
    backgroundColor: 'white',
  },
  imageContainer: {
    flex: 3,
    borderTopLeftRadius: Scaled.screen.height * 0.06,
    borderTopRightRadius: Scaled.screen.height * 0.06,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    alignSelf: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    height: '80%',
    width: '80%',
    zIndex: 1,
  },
});
