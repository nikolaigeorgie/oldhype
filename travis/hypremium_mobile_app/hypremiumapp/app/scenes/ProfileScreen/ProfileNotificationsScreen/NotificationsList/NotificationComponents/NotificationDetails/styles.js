import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 3,
    height: '100%',
    justifyContent: 'center',
  },
  title: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
    width: '100%',
  },
  date: {
    textAlign: 'left',
    color: Colors.HLighterGray,
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
  },
  price: {
    fontFamily: Fonts.type.bold,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  check: {
    width: 8,
    height: 8,
    marginLeft: 6,
  },
});
