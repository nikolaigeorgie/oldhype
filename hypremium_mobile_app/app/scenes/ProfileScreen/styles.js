import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../themes/';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    backgroundColor: '#222',
  },
  profileHeader: {
    height: Scaled.screen.height * 0.25,
    top: ifIphoneX(Scaled.screen.width / 6) || Scaled.screen.width / 10,
    marginVertical: ifIphoneX('4%') || '3%',
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileMain: {
    backgroundColor: Colors.lightGray,
  },
  rowOfTwoButtons: {
    height: Scaled.screen.height * 0.25,
    flexDirection: 'row',
  },
  username: {
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    width: '100%',
    textAlign: 'center',
    bottom: ifIphoneX('25%') || '15%',
  },
  titleStyle: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.heavy,
    letterSpacing: 1.5,
  },
});
