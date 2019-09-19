import { StyleSheet } from 'react-native';
import { Scaled, Colors, Fonts } from '../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  headerTextView: {
    backgroundColor: 'transparent',
    height: Scaled.screen.height * 0.13,
    justifyContent: 'flex-end',
    paddingLeft: Scaled.screen.width * 0.06,
    marginBottom: Scaled.screen.width * 0.02,
  },
  navButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: Scaled.screen.height * 0.04,
    top: Scaled.screen.height * 0.003,
    marginRight: Scaled.screen.width * 0.06,
  },
  headerText: {
    color: Colors.black,
    fontSize: Scaled.fontSize.h4,
    fontFamily: Fonts.type.black,
  },
  headerWrapper: {
    paddingBottom: Scaled.screen.height * 0.015,
  },
  buttonContainer: {
    width: Scaled.screen.width * 0.1,
  },
  buttonImage: {
    height: 20,
    width: 20,
    tintColor: Colors.black,
  },
});
