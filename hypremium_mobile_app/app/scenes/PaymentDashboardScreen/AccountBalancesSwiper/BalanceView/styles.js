import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  swipeCardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '5%',
  },
  lottieAnimationContainer: {
    height: 80,
    width: '100%',
  },
  dollarSign: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h4,
    fontWeight: 'normal',
    color: Colors.white,
    left: -Scaled.screen.width * 0.01,
    marginTop: Scaled.screen.width * 0.12,
  },
  amountText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h2,
    fontWeight: 'normal',
    marginTop: Scaled.screen.width * 0.1,
    color: Colors.white,
  },
  balanceText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h12,
    fontWeight: 'normal',
    color: Colors.white,
  },
});
