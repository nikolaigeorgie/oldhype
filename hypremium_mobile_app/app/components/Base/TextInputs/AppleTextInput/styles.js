import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  textInput: {
    height: Scaled.screen.width * 0.07,
    backgroundColor: Colors.white,
    borderWidth: 0.5,
    borderColor: Colors.HMediumGray,
    borderRadius: 3,
    paddingLeft: 5,
    textAlign: 'left',
  },
  errorViewContainer: {
    flex: 5,
  },
  errorView: {
    alignSelf: 'center',
  },
  errorText: {
    color: Colors.brightRed,
    marginTop: '3%',
    fontFamily: Fonts.type.system,
    textAlign: 'center',
    fontSize: Fonts.size.small,
  },
});
