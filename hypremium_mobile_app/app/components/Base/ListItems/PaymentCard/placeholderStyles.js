import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import {
  ApplicationStyles,
  Colors,
  Fonts,
  Scaled,
} from '../../../../themes/index';

const IPX_RATIO = 0.6;
const IPX_HEIGHT = Scaled.screen.height * 0.15;
const NON_IPX_HEIGHT = Scaled.screen.height * 0.17;

const CONTAINER_HEIGHT = ifIphoneX(IPX_HEIGHT, NON_IPX_HEIGHT);
const CONTAINER_WIDTH = ifIphoneX(
  IPX_HEIGHT / IPX_RATIO,
  NON_IPX_HEIGHT / IPX_RATIO,
);
const PADDING_RIGHT = '10%';

export default StyleSheet.create({
  mainContainer: {
    height: CONTAINER_HEIGHT,
    width: CONTAINER_WIDTH,
    borderRadius: 9,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Scaled.screen.width * 0.01,
    marginTop: -Scaled.screen.width * 0.03,
    ...ApplicationStyles.baseBottomShadowHeavy,
  },
  cardContainer: {
    flex: 1,
    height: '100%',
    width: '100%',
    paddingLeft: '10%',
  },
  firstHorizontalSection: {
    flex: 0.3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondHorizontalSection: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  thirdHorizontalSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: PADDING_RIGHT,
  },
  cardNumberContainer: {
    flexDirection: 'row',
    width: '100%',
  },
  cardNumberCircles: {
    fontSize: Scaled.fontSize.h13,
    letterSpacing: 1.9,
    fontFamily: Fonts.type.base,
    color: Colors.white,
  },
  chipContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
  },
  chipImage: {
    width: 22,
    height: 22,
  },
  brandImage: {
    width: 30,
    height: 30,
    position: 'absolute',
    top: '8%',
    right: '8%',
  },
  leftSideDetails: {
    flex: 1,
  },
  rightSideDetails: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: 3,
  },
  label: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h13,
    color: Colors.white,
  },
  cardInfoText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h13,
    color: Colors.white,
  },
  lastFourText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h13,
    color: Colors.white,
  },
});
