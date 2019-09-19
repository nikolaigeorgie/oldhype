import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes';

export default StyleSheet.create({
  flatListContainer: {
    marginTop: Scaled.screen.width * 0.07,
    marginBottom: Scaled.screen.width * 0.03,
    paddingHorizontal: 15,
  },
  lastWeek: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'right',
    color: Colors.HDarkGray,
  },
  date: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'right',
    color: Colors.HMediumGray,
  },
  lastWeekContainer: {
    flex: 1,
    height: Scaled.screen.width * 0.125,
    justifyContent: 'space-between',
  },
});
