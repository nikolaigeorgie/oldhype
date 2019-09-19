import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: ifIphoneX(45) || 20,
  },
  title: {
    fontSize: 35,
    fontFamily: Fonts.type.medium,
    marginLeft: '5%',
    marginTop: '9%',
  },
  animatedTopContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 1,
    backgroundColor: 'rgba(255,255,255, 0.8)',
  },
  loaderContainer: {
    height: '100%',
    width: '30%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
