import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes';

const top = Scaled.screen.width / 5.1;

export default StyleSheet.create({
  scrollViewContainer: {
    top,
  },
  headerContainer: {
    height: Scaled.screen.width / 11,
    justifyContent: 'space-between',
    marginTop: Scaled.screen.width / 20,
  },
  downArrowContainerSmall: {
    height: Scaled.screen.width / 7,
    justifyContent: 'center',
    marginTop: Scaled.screen.width / 13,
  },
  downArrowContainerLarge: {
    height: Scaled.screen.width / 15,
    justifyContent: 'center',
    marginTop: Scaled.screen.width / 13,
    bottom: Scaled.screen.width / 50,
  },
  headerLabel: {
    textAlign: 'center',
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  subtitleLabel: {
    textAlign: 'center',
    color: Colors.HMediumGray,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    marginTop: Scaled.screen.width / 50,
  },
  separator: {
    width: '90%',
    height: 1,
    alignSelf: 'center',
    backgroundColor: Colors.HLightestGray,
  },
  downArrow: {
    height: Scaled.screen.width / 55,
    width: Scaled.screen.width / 40,
    alignSelf: 'center',
    tintColor: Colors.HMediumGray,
  },
  childrenContainer: {
    overflow: 'hidden',
    top: Scaled.screen.width / 15,
  },
});
