import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts } from '../../../../../themes/index';
import Scaled from '../../../../../themes/Scaled';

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
    paddingTop: Scaled.screen.width * 0.1,
  },
  headerTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 3,
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: 16,
    alignSelf: 'center',
  },
  closeButtonContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  getNotifiedContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  closeButton: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
    tintColor: Colors.black,
  },
  getNotfiedImage: {
    height: Scaled.screen.width * 0.06,
    width: Scaled.screen.width * 0.06,
  },
});
