import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Scaled from '../../../../../themes/Scaled';
import Colors from '../../../../../themes/Colors';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';
import Fonts from '../../../../../themes/Fonts';

const { width } = Scaled.screen;

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  imageStyle: {
    height: Scaled.screen.width * 0.7,
    width: Scaled.screen.width * 0.76,
    marginTop: Scaled.screen.width * 0.1,
    alignSelf: 'center',
    ...ApplicationStyles.baseShadow,
  },
  buttonContainer: {
    marginTop: Scaled.screen.width * 0.8,
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
  },
  takePhotoButton: {
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
    height: Scaled.screen.width / 7,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 5,
    ...ApplicationStyles.lightButtonShadow,
    flexDirection: 'row',
    paddingHorizontal: Scaled.screen.width * 0.04,
  },
  takePhotoText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  promptText: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    alignSelf: 'center',
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
  },
  promptBlurb: {
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    marginTop: Scaled.screen.width * 0.02,
  },
  skipButton: {
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
  contentContainer: {
    paddingVertical: ifIphoneX(width * 0.16, width * 0.05),
    flex: 1,
    justifyContent: 'space-between',
  },
  continueButtonContainer: {
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
    bottom: Scaled.screen.width * 0.03,
  },
  rightImageStyle: {
    width: Scaled.screen.width * 0.35,
    height: Scaled.screen.width * 0.2,
    right: Scaled.screen.width * 0.25,
    tintColor: Colors.HDarkGray,
  },
  checkMarkImage: {
    width: Scaled.screen.width * 0.15,
    height: Scaled.screen.width * 0.15,
    left: Scaled.screen.width * 0.02,
  },
  headerContainer: {
    marginTop: Scaled.navBarOffset,
    marginHorizontal: '5%',
  },
  headerText: {
    fontSize: Fonts.size.h3,
    fontFamily: Fonts.type.bold,
    marginTop: '2%',
  },
  headerSubtitleText: {
    fontSize: Fonts.size.h10,
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
  },
});
