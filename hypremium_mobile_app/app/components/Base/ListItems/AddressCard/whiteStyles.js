import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';
import Colors from '../../../../themes/Colors';

export default StyleSheet.create({
  addressEntry: {
    height: Scaled.screen.width * 0.35,
    width: Scaled.screen.width * 0.87,
    alignSelf: 'center',
    borderRadius: Scaled.screen.width * 0.05,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    backgroundColor: 'white',
    flexDirection: 'row',
    marginTop: Scaled.screen.width * 0.01,
    paddingVertical: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.045,
  },
  addressContainer: {
    flex: 1,
  },
  deleteImage: {
    width: Scaled.screen.width * 0.07,
    height: Scaled.screen.width * 0.07,
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    marginLeft: Scaled.screen.width / 10,
  },
  addressHeader: {
    flex: 1,
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h8,
    paddingBottom: Scaled.screen.width * 0.01,
  },
  addressText: {
    flex: 1,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  buttonIcon: {
    height: 17,
    width: 17,
    tintColor: 'black',
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  contentContainer: {
    flex: 4,
  },
});
