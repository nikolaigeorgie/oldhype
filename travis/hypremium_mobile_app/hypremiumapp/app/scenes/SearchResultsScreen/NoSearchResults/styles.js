import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  noResultsIcon: {
    width: Scaled.screen.width / 2,
    height: Scaled.screen.width / 2,
    tintColor: Colors.white,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.175,
    top: Scaled.screen.width * 0.05,
  },

  noResultsText: {
    color: Colors.HMediumGray,
    textAlign: 'center',
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
    lineHeight: 20,
  },
});
