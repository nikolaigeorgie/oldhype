import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../../../themes/index';
import ApplicationStyles from '../../../../../../themes/ApplicationStyles';
import Colors from '../../../../../../themes/Colors';

export default StyleSheet.create({
  featuredContainer: {
    width: Scaled.screen.width,
    zIndex: 1,
    alignSelf: 'center',
  },
  featuredHeader: {
    marginTop: Scaled.screen.height * 0.12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Scaled.screen.width * 0.07,
    alignItems: 'center',
  },
  brandLogo: {
    height: Scaled.screen.width * 0.12,
    width: Scaled.screen.width * 0.12,
  },
  productName: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h7,
    width: '60%',
  },
  linearGradient: {
    width: Scaled.screen.width,
  },
  category: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h10,
    paddingLeft: Scaled.screen.width * 0.075,
    marginTop: Scaled.screen.width * 0.015,
  },
  brandImageContainer: {
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 0.25,
  },
  hypremiumText: {
    ...ApplicationStyles.onBoardingLogo,
    fontSize: Scaled.fontSize.h10,
    color: Colors.black,
  },
});
