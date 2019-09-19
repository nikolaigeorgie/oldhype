import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { ApplicationStyles, Colors, Fonts } from '../../../../../themes/index';

export default StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...ifIphoneX({
      marginTop: 35,
    }),
    marginHorizontal: 20,
    marginBottom: 30,
  },
  headerTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 3,
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: 16,
    color: '#4A4A4A',
    alignSelf: 'center',
  },
  closeButtonContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    right: 5,
  },
  closeButton: {
    height: 19,
    width: 19,
    tintColor: '#000',
  },
});
