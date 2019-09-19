import { Dimensions, StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../themes/index';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: SCREEN_WIDTH,
  },
  paymentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '100%',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Fonts.type.bold,
    letterSpacing: 2,
  },
  lineSeparator: {
    width: SCREEN_WIDTH,
    height: 0,
    marginTop: 0,
  },
  buttonStyle: {
    position: 'absolute',
    bottom: ifIphoneX(35) || 25,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: 200,
    height: 40,
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
  bottomContainer: {
    width: '100%',
    height: 85,
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  cardListContentContainer: {
    paddingBottom: 100,
  },
  noCardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '60%',
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '25%',
    height: '25%',
  },
  cardContainer: {
    flex: 1,
    width: '100%',
  },
});
