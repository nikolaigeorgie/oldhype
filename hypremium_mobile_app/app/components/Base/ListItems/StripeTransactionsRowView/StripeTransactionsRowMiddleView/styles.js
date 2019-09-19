import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../../themes';
import Scaled from '../../../../../themes/Scaled';

export default StyleSheet.create({
  middle: {
    flex: 2.5,
    justifyContent: 'space-between',
    borderRightWidth: 0.2,
    borderRightColor: Colors.HLighterGray,
    height: '75%',
    alignSelf: 'center',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  payoutContainer: {
    flex: 0.5,
  },
  transactionTypeText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h11,
    color: Colors.white,
  },
  orderNumberUnderlineText: {
    textDecorationLine: 'underline',
  },
  transactionDate: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h12,
    color: Colors.white,
  },
});
