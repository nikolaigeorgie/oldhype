import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../themes';

export default StyleSheet.create({
  paymentDashboardContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: '#252525',
    height: Scaled.screen.width * 0.17,
    paddingHorizontal: Scaled.screen.width * 0.05,
    paddingTop: Scaled.screen.width * 0.012,
    zIndex: 1,
  },
  cashIcon: {
    tintColor: Colors.white,
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
  },
  cashOutNowText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    color: Colors.white,
    marginLeft: Scaled.screen.width * 0.05,
  },
  textHolder: {
    flexDirection: 'row',
  },
});
