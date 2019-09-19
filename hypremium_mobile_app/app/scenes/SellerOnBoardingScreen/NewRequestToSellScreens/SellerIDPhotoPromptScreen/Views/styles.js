import { StyleSheet } from 'react-native';
import Scaled from '../../../../../themes/Scaled';
import Colors from '../../../../../themes/Colors';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';
import Fonts from '../../../../../themes/Fonts';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  imageStyle: {
    height: Scaled.screen.width * 0.45,
    width: Scaled.screen.width * 0.45,
    alignSelf: 'center',
    marginTop: Scaled.screen.width * 0.1,
  },
  takePhotoButton: {
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
    height: Scaled.screen.width / 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: 5,
    ...ApplicationStyles.lightButtonShadow,
  },
  takePhotoText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  promptText: {
    fontFamily: Fonts.type.heavy,
    color: Colors.HDarkGray,
    alignSelf: 'center',
    fontSize: Scaled.fontSize.h8,
    textAlign: 'center',
    marginTop: Scaled.screen.width * 0.09,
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
    marginTop: Scaled.screen.width * 0.07,
  },
  contentContainer: {
    paddingVertical: Scaled.screen.width * 0.05,
    flex: 0.8,
    justifyContent: 'space-between',
    top: Scaled.screen.height * 0.04,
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
