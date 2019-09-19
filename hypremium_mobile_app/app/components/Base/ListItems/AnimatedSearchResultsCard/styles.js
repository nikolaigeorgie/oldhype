import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled, Styles } from '../../../../themes';

const borderRadius = 10;
const cardHeight = Scaled.screen.width * 0.8;

export default StyleSheet.create({
  containerView: {
    width: Scaled.screen.width,
    paddingHorizontal: Scaled.screen.width * 0.1,
    height: ifIphoneX(Scaled.screen.height * 0.42) || cardHeight,
    paddingVertical: Scaled.screen.width * 0.04,
    alignSelf: 'center',
  },
  gridViewContainer: {
    ...Styles.blurredCardContainer,
  },
  soldOutGridViewContainer: {
    width: Scaled.screen.width * 0.43,
    bottom: Scaled.screen.width * 0.03,
  },
  gridViewPortion: {
    flex: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topPortion: {
    height: Scaled.screen.width * 0.15,
    backgroundColor: Colors.white,
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.7,
    shadowRadius: 2,
    borderTopLeftRadius: borderRadius,
    borderTopRightRadius: borderRadius,
    alignItems: 'center',
    zIndex: 0,
    top: 10,
    justifyContent: 'center',
  },
  imageContainer: {
    flex: 1,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    backgroundColor: Colors.white,
    width: '100%',
  },
  topDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: Scaled.screen.width * 0.05,
  },
  title: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
    flex: 4,
  },
  pinAndShareContainer: {
    flex: 2,
    alignItems: 'flex-end',
    paddingTop: 3,
  },
  price: {
    fontFamily: Fonts.type.base,
    textAlign: 'center',
    color: '#000',
    fontSize: Scaled.fontSize.h9,
    fontWeight: '600',
  },
  bottomPortion: {
    backgroundColor: Colors.white,
    width: '100%',
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    height: Scaled.screen.width * 0.2,
    borderBottomLeftRadius: borderRadius,
    borderBottomRightRadius: borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseButton: {
    width: Scaled.screen.width * 0.4,
    height: Scaled.screen.width * 0.11,
    justifyContent: 'center',
    borderColor: Colors.green,
    borderWidth: 2,
    borderRadius: Scaled.screen.width * 0.05,
    backgroundColor: Colors.white,
    alignSelf: 'center',
  },
  soldOutContainer: {
    backgroundColor: Colors.white,
    width: '100%',
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    height: Scaled.screen.width * 0.2,
    borderBottomLeftRadius: borderRadius,
    borderBottomRightRadius: borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 1,
  },
  soldOutText: {
    alignSelf: 'center',
    textAlign: 'center',
    zIndex: 5,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
    color: '#BFBFBF',
  },
});
