import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    ...ifIphoneX({
      marginTop: 35,
    }),
  },
  headerContainer: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  headerText: {
    fontFamily: Fonts.type.helvetica,
    fontSize: 30,
    fontWeight: '500',
    letterSpacing: -0.5,
  },
  confirmButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: '20%',
  },
  passwordsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
