import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewContainer: {
    backgroundColor: Colors.white,
    width: ifIphoneX('85%') || '85%',
    height: ifIphoneX('29%') || '34%',
    borderRadius: 20,
  },
  header: {
    justifyContent: 'center',
    paddingHorizontal: 20,
    fontFamily: Fonts.type.black,
    fontSize: 16,
    textAlign: 'center',
    alignSelf: 'center',
  },
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomButtons: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerButtons: {
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    borderBottomLeftRadius: 20,
    borderBottomEndRadius: 20,

    shadowColor: '#777',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 1,
  },
  buttonText: {
    flex: 1,
    fontFamily: Fonts.type.black,
    fontSize: 14,
    color: '#000',
    paddingTop: 26,
  },
});
