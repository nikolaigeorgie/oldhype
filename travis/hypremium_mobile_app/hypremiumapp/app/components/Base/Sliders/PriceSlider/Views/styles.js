import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../../themes';

export default StyleSheet.create({
  marker: {
    height: Scaled.screen.width / 30,
    width: Scaled.screen.width / 30,
    backgroundColor: 'black',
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
    bottom: Scaled.screen.width / 40,
  },
  priceText: {
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
  },
});
