import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../../themes';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const CARD_HEIGHT =
  ifIphoneX(SCREEN_HEIGHT / 1.52) || SCREEN_HEIGHT - SCREEN_WIDTH / 1.9;
const CONTAINER_VIEW_WIDTH = SCREEN_WIDTH;
const CONTAINER_WIDTH = ifIphoneX(SCREEN_WIDTH / 1.25) || SCREEN_WIDTH / 1.35;

export default StyleSheet.create({
  mainContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: CONTAINER_VIEW_WIDTH,
    marginTop: 10,
  },
  container: {
    alignSelf: 'center',
    height: CARD_HEIGHT,
    width: CONTAINER_WIDTH,
    borderRadius: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowRadius: 6,
    marginTop: 10,
    shadowOpacity: 0.9,
    backgroundColor: 'white',
  },
  headerContainer: {
    flexDirection: 'row',
    marginHorizontal: '6%',
    top: '7%',
    zIndex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontFamily: Fonts.type.black,
    width: '50%',
    fontSize: 12,
  },
  size: {
    fontFamily: Fonts.type.light,
    fontSize: 13,
    letterSpacing: 2,
  },
  imageContainer: {
    flex: 3,
    zIndex: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    alignSelf: 'center',
    flex: 1,
    height: '55%',
    width: '65%',
    zIndex: 1,
  },
  footer: {
    flex: 1.4,
    backgroundColor: 'white',
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.2,
    justifyContent: 'center',
  },
  offerHeaderText: {
    fontFamily: Fonts.type.medium,
    fontSize: 16,
    width: '100%',
    textAlign: 'center',
    bottom: 2,
    height: '16%',
  },
  offerText: {
    fontFamily: Fonts.type.black,
    fontSize: 40,
    textAlign: 'center',
    height: '30%',
    marginBottom: 12,
  },
  acceptButtonContainer: {
    height: '26%',
    width: '45%',
    alignSelf: 'center',
    paddingHorizontal: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
