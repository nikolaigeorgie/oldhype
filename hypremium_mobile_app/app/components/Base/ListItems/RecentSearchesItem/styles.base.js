import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const WIDTH = Scaled.screen.width * 0.4;
const HEIGHT = Scaled.screen.width * 0.104;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignSelf: 'center',
    height: HEIGHT,
    width: WIDTH,
    maxHeight: 50,
    marginHorizontal: Scaled.screen.width * 0.013,
    borderRadius: Scaled.screen.width * 0.02,
    backgroundColor: Colors.white,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.1,
  },
  touchableContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Scaled.screen.width * 0.01,
  },
  brandImageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: Scaled.screen.width * 0.02,
  },
  brandImage: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
  },
  textContainer: {
    flexDirection: 'column',
    flex: 3,
    alignItems: 'flex-start',
    justifyContent: 'space-around',
  },
  brandText: {
    color: Colors.darkCloud,
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
  },
  footerText: {
    color: Colors.lightCloud,
    fontSize: Scaled.fontSize.h12,
    paddingTop: 5,
    fontFamily: Fonts.type.medium,
  },
  closeImageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeImage: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
    tintColor: '#d4d4d4',
  },
});
