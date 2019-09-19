import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../../../../../../../themes';

const marginTop =
  ifIphoneX(Scaled.screen.width * 0.1) || Scaled.screen.width * 0.06;
const navElementWidth = Scaled.screen.width / 5;

export default StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop,
    marginHorizontal: Scaled.screen.width * 0.05,
    backgroundColor: 'transparent',
    height: Scaled.screen.width * 0.15,
  },
  pinShare: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  closeImage: {
    tintColor: 'black',
    marginLeft: Scaled.screen.width * 0.01,
    height: Scaled.screen.width * 0.04,
    width: Scaled.screen.width * 0.06,
  },
  closeButton: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.15,
    zIndex: 5,
  },
  linearGradient: {
    width: Scaled.screen.width,
    position: 'absolute',
  },
  navElement: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: navElementWidth,
    flex: 1,
  },
  centerLogo: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: navElementWidth,
    height: '100%',
  },
});
