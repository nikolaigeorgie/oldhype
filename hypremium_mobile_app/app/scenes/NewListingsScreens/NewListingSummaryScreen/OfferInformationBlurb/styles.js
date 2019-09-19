import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../themes';
import Scaled from '../../../../themes/Scaled';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginTop: '6.5%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: ifIphoneX('70%') || '80%',
    paddingHorizontal: Scaled.screen.width * 0.2,
  },
  informationText: {
    fontFamily: Fonts.type.medium,
    fontSize: 10,
    color: '#4A4A4A',
    textAlign: 'center',
    width: ifIphoneX('70%') || '80%',
    lineHeight: 18,
    top: ifIphoneX('4%'),
  },
});
