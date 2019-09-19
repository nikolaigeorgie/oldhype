import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors, ApplicationStyles } from '../../themes/index';

export default StyleSheet.create({
  cardAndChangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Scaled.screen.height * 0.04,
  },
  cardTextInfo: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: '#888888',
  },
  changeButtonView: {
    backgroundColor: 'white',
    height: Scaled.screen.height * 0.03,
    width: Scaled.screen.height * 0.08,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Scaled.screen.width * 0.05,
    marginTop: Scaled.screen.height * 0.04,
    ...ApplicationStyles.ovalShadow,
  },
  changeButton: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
  cardImage: {
    height: 20,
    width: 20,
  },
  redText: {
    color: 'red',
  },
});
