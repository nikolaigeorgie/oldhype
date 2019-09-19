import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 0.8,
    paddingHorizontal: Scaled.screen.width / 20,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowRadius: 2.0,
    shadowOpacity: 0.2,
    backgroundColor: Colors.white,
  },
  dotMargin: {
    marginBottom: -Scaled.screen.width / 30,
  },
  headerContainer: {
    flex: 0.5,
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
  },
  subHeaderText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
  bodyContainer: {
    flex: 3,
    justifyContent: 'center',
  },
  text: {
    color: Colors.HMediumGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
  },
  bottomTextMargin: {
    marginTop: Scaled.screen.width / 10,
  },
  inactiveBlackDots: {
    color: Colors.HMediumGray,
  },
  activeBlackDots: {
    color: Colors.black,
  },
});
