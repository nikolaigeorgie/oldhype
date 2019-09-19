import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const { height } = Scaled.screen;

export default StyleSheet.create({
  mainContainer: {
    flex: height < 650 ? 0.5 : 0.4,
  },
  avgPriceTitle: {
    alignSelf: 'center',
    marginTop: Scaled.screen.width * 0.1,
    fontSize: Scaled.fontSize.h9,
    color: Colors.fallout,
    fontFamily: Fonts.type.black,
  },
  chartStatsContainer: {
    paddingTop: Scaled.screen.width * 0.06,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  lastPairSoldText: {
    color: Colors.fallout,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  innerLastSoldText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
  },
  // LAST PRICE
  lastPrice: {
    marginLeft: Scaled.screen.width * 0.02,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  lastSoldPriceText: {
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.heavy,
    color: Colors.fallout,
  },
  greenUpArrow: {
    height: Scaled.screen.width * 0.02,
    width: Scaled.screen.width * 0.04,
    left: Scaled.screen.width * 0.02,
  },
  priceText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
  },
  avgNewText: {
    color: Colors.fallout,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  itemSelectedStyle: {},
  itemUnselectedStyle: {},
});
