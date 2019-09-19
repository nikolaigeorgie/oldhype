import { StyleSheet, Dimensions } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Scaled } from '../../themes';

const screenWidth = Dimensions.get('window').width;

export default StyleSheet.create({
  tabBarContainer: {
    width: screenWidth,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    paddingBottom: ifIphoneX(20) || 0,
    justifyContent: 'space-between',
    backgroundColor: 'white',
    height: ifIphoneX(80) || Scaled.screen.height * 0.08,
    shadowOffset: {
      width: 0.5,
      height: -4,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.1,
    zIndex: 6,
  },
  tabIconContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
