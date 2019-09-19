import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../../../themes/index';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;

const SUB_DIMESIONS = SCREEN_HEIGHT - SCREEN_WIDTH;
const CALCULATED_HEIGHT = SUB_DIMESIONS * 1.5 - Scaled.screen.width * 0.05;

const CARD_HEIGHT = ifIphoneX(SCREEN_HEIGHT / 1.52) || CALCULATED_HEIGHT;

const CONTAINER_VIEW_WIDTH = Scaled.screen.width;
const CONTAINER_WIDTH = ifIphoneX(SCREEN_WIDTH / 1.2) || SCREEN_WIDTH / 1.35;

const BORDER_RADIUS = (Scaled.screen.width * 0.05) / 2;

export default StyleSheet.create({
  containerView: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: CONTAINER_VIEW_WIDTH,
    marginTop: Scaled.screen.height * 0.03,
  },
  gridViewContainer: {
    width: Scaled.screen.width * 0.45,
    height: Scaled.screen.width * 0.6,
    shadowColor: '#ccc',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    marginHorizontal: '1.5%',
    shadowRadius: 6,
    shadowOpacity: 0.7,
    paddingHorizontal: Scaled.screen.width * 0.2,
    borderRadius: BORDER_RADIUS,
    marginTop: Scaled.screen.height * 0.02,
    backgroundColor: 'white',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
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
    flex: 1,
    borderTopLeftRadius: BORDER_RADIUS,
    borderTopRightRadius: BORDER_RADIUS,
  },
  headerText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    marginHorizontal: Scaled.screen.width * 0.05,
    marginTop: Scaled.screen.width * 0.03,
    zIndex: 0,
  },
  brandImageContainer: {
    flex: 4,
    maxHeight: 50,
  },
  brandImage: {
    zIndex: 3,
    width: Scaled.screen.width * 0.15,
    height: '100%',
  },
  priceContainer: {
    flex: 4,
    alignItems: 'flex-end',
  },
  price: {
    fontFamily: Fonts.type.book,
    zIndex: 2,
    fontSize: Scaled.fontSize.h8,
  },
  soldOut: {
    fontFamily: Fonts.type.book,
    zIndex: 2,
    fontSize: 14,
  },
  imageStyle: {
    height: '47%',
    width: '100%',
    flex: 3,
    justifyContent: 'center',
  },
  horizontalCardStyle: {
    flex: 3,
    borderTopLeftRadius: BORDER_RADIUS,
    borderTopRightRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
    alignItems: 'center',
    borderBottomRightRadius: BORDER_RADIUS,
    justifyContent: 'center',
  },
  productTitle: {
    marginTop: 5,
    zIndex: 2,
    width: '80%',
    fontSize: Scaled.fontSize.h11,
    marginLeft: Scaled.screen.width * 0.05,
    fontFamily: Fonts.type.black,
  },
  footerContainer: {
    backgroundColor: 'rgba(249, 249, 249, 1)',
    flex: 1.4,
    borderBottomRightRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
  },
  pinShareButton: {
    flex: 3,
    justifyContent: 'center',
  },
  purchaseOptionsContainer: {
    flex: 7,
  },
  purchaseButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseButton: {
    alignSelf: 'center',
    backgroundColor: 'transparent',
    width: Scaled.screen.width * 0.46,
    zIndex: 1,
    height: Scaled.screen.width * 0.1,
    justifyContent: 'center',
    borderColor: Colors.green,
    borderWidth: 2,
    borderRadius: (Scaled.screen.width * 0.1) / 2,
  },
  purchaseText: {
    fontFamily: Fonts.type.black,
    textAlign: 'center',
    color: Colors.green,
    fontSize: Scaled.fontSize.h9,
    width: '100%',
    alignSelf: 'center',
  },
  makeOfferButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  makeOfferButton: {
    alignSelf: 'center',
  },
  makeOfferText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.screen.h12,
    color: '#4A4A4A',
  },
});
