import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../themes';

const { height, width } = Scaled.screen;

export default StyleSheet.create({
  circleContainer: {
    alignSelf: 'center',
    position: 'absolute',
    height: width * 0.06,
    width: width * 0.06,
    borderRadius: 30,
    shadowColor: '#bbb',
    shadowOffset: { width: 0.5, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
    borderColor: Colors.steel,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redX: {
    height: width * 0.03,
    width: width * 0.03,
  },
  activatedIcon: {
    color: Colors.green,
    fontWeight: '900',
    fontSize: width * 0.045,
  },
  activatedIconFailure: {
    color: 'red',
    fontWeight: '900',
    fontSize: width * 0.045,
  },
  deactivatedIcon: {
    color: Colors.steel,
    fontSize: width * 0.025,
  },
  statusInfo: {
    position: 'relative',
    left: -width * 0.25,
    top: 0,
  },
  statusText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
    textAlign: 'right',
  },
  statusTextDeactivated: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
    color: '#dcdcdc',
    textAlign: 'right',
  },
  statusDate: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    marginTop: height * 0.01,
    color: '#575656',
    textAlign: 'right',
  },
  statusDateDeactivated: {
    marginTop: 10,
    color: 'transparent',
    textAlign: 'right',
  },
  redXIcon: {
    height: width * 0.045,
    width: width * 0.045,
  },
});
