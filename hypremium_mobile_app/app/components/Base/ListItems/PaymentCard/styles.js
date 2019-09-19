import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import {
  ApplicationStyles,
  Colors,
  Fonts,
  Scaled,
} from '../../../../themes/index';

const CONTAINER_HEIGHT =
  ifIphoneX(Scaled.screen.height * 0.198) || Scaled.screen.height * 0.23;
const CONTAINER_WIDTH =
  ifIphoneX(Scaled.screen.height * 0.33) || Scaled.screen.height * 0.37;
const PADDING_RIGHT = '15%';

export default StyleSheet.create({
  mainContainer: {
    height: CONTAINER_HEIGHT,
    width: CONTAINER_WIDTH,
    borderRadius: 9,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Scaled.screen.width * 0.04,
    ...ApplicationStyles.baseBottomShadowHeavy,
  },
  cardContainer: {
    flex: 1,
    height: '100%',
    width: '100%',
    paddingLeft: '15%',
    paddingBottom: '5%',
  },
  firstHorizontalSection: {
    flex: 0.6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondHorizontalSection: {
    flex: 0.9,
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
    fontSize:
      Scaled.screen.height > 800 ? Scaled.fontSize.h10 : Scaled.fontSize.h11,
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
    width: 30,
    height: 30,
  },
  brandImage: {
    width: 40,
    height: 40,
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
    fontSize: 7,
    color: Colors.white,
  },
  cardInfoText: {
    fontFamily: Fonts.type.base,
    fontSize: 10,
    color: Colors.white,
  },
  lastFourText: {
    fontFamily: Fonts.type.base,
    fontSize: 12,
    color: Colors.white,
  },
});
