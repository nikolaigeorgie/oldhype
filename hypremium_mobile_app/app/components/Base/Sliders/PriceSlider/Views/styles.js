import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../../themes';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  marker: {
    height: Scaled.screen.width / 20,
    width: Scaled.screen.width / 20,
    backgroundColor: Colors.white,
    ...ApplicationStyles.baseShadow,
    top: Scaled.screen.width * 0.01,
    borderRadius: Scaled.screen.width / 7.5,
  },
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: Scaled.screen.width / 50,
  },
  minMaxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '84%',
    bottom: Scaled.screen.width / 50,
  },
  priceText: {
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
});
