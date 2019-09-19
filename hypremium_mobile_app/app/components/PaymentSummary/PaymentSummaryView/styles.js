import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: { height: '12%' },
  informationContainer: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: '5%',
  },
  couponButtonContainer: {
    flex: 1,
    marginLeft: '5%',
  },
  label: {
    fontFamily: Fonts.type.medium,
    color: '#4A4A4A',
    fontSize: Scaled.fontSize.h10,
  },
  athenticationFee: {
    fontFamily: Fonts.type.heavy,
    color: '#03BF62',
  },
});
