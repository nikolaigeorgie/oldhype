import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../themes/index';

export default StyleSheet.create({
  infoContentContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: Scaled.screen.width * 0.05,
    height: Scaled.screen.width * 0.35,
  },
  infoText: {
    fontFamily: Fonts.type.medium,
    color: Colors.HLighterGray,
    fontSize: Scaled.fontSize.h10,
  },
  detailsScrollView: {
    height: '40%',
    marginBottom: (5 / Scaled.screen.width) * 100,
  },
  bottomDetailsContainer: {
    top: '5%',
    width: Scaled.screen.width * 0.9,
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
  },
});
