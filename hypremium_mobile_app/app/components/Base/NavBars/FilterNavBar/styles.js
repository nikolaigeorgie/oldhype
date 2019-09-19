import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  modalHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: ifIphoneX('13%') || Scaled.screen.width / 8,
    marginHorizontal: '5%',
  },
  headerText: {
    fontFamily: Fonts.type.heavy,
    textAlign: 'center',
    color: Colors.black,
    fontSize: Scaled.fontSize.h8,
  },
  filterContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  clearText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.black,
  },
  closeIcon: {
    width: 15,
    height: 15,
    marginLeft: 10,
    tintColor: '#fff',
  },
  buttonContainer: { flex: 1 },
});
