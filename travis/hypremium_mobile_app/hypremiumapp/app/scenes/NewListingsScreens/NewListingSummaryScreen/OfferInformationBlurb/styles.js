import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginTop: '6.5%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: '20%',
    width: ifIphoneX('70%') || '80%',
  },
  informationText: {
    fontFamily: Fonts.type.medium,
    fontSize: 10,
    flex: 1,
    color: '#4A4A4A',
    textAlign: 'center',
    width: '100%',
    lineHeight: 18,
    top: ifIphoneX('4%'),
  },
});
