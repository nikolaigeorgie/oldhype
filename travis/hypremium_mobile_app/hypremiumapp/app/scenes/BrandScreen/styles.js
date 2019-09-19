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
  },
  detailsContainer: {
    marginHorizontal: '5%',
  },
  loaderContainer: {
    height: '100%',
    width: '30%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
