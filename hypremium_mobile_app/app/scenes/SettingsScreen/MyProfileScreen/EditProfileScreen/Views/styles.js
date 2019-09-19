import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../../themes/index';

const EDIT_BUTTON_WIDTH = Scaled.screen.width / 6;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  textFieldContainer: {
    width: '88%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    borderWidth: 1,
    borderColor: Colors.HDarkGray,
    borderRadius: 20,
    paddingHorizontal: 3,
    paddingVertical: 2,
    width: EDIT_BUTTON_WIDTH,
    alignItems: 'center',
  },
  hideBorder: {
    borderWidth: 0,
  },
  editButtonText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    letterSpacing: 1,
    color: Colors.HDarkGray,
  },
});
