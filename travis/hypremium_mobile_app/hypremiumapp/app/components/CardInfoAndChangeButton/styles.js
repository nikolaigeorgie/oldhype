import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../themes/index';

export default StyleSheet.create({
  cardAndChangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTextInfo: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: '#888888',
  },
  changeButton: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    marginLeft: Scaled.screen.width * 0.03,
    color: '#868686',
  },
  cardImage: {
    height: 20,
    width: 20,
  },
  redText: {
    color: 'red',
  },
});
