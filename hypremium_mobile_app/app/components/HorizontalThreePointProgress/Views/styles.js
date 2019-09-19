import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

const CIRCLE_DIAMETER = Scaled.screen.width / 13;

export default StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    width: Scaled.screen.width * 0.95,
    height: Scaled.screen.height / 7,
    alignSelf: 'center',
    marginTop: Scaled.screen.width / 25,
  },
  horizontalLine: {
    height: 1,
    position: 'absolute',
    backgroundColor: Colors.HLightestGray,
    width: Scaled.screen.width / 3,
    top: '40%',
    left: '40%',
  },
  sectionContainer: {
    width: '33%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelText: {
    paddingTop: 5,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  labelDisabled: {
    color: Colors.HMediumGray,
  },
  failedCircle: { backgroundColor: Colors.red },
  circle: {
    backgroundColor: Colors.green,
    width: CIRCLE_DIAMETER,
    height: CIRCLE_DIAMETER,
    borderRadius: CIRCLE_DIAMETER,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  inActiveCircle: {
    backgroundColor: Colors.HLightestGray,
  },
  circleText: {
    fontFamily: Fonts.type.bold,
    color: Colors.white,
  },
  checkMark: {
    tintColor: Colors.white,
    width: '40%',
    height: '40%',
  },
});
