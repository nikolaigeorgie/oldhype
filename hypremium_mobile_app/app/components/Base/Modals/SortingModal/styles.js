import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end',
  },
  modal: {
    height: '22%',
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: Scaled.screen.width * 0.04,
    paddingBottom: ifIphoneX(30) || 0,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    shadowColor: '#ddd',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 1.0,
    shadowRadius: 2,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    top: ifIphoneX(Scaled.screen.width * 0.02),
  },
  headerText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
    fontWeight: '400',
    color: 'rgba(0, 0, 0, 0.3)',
  },
  textSelected: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
});
