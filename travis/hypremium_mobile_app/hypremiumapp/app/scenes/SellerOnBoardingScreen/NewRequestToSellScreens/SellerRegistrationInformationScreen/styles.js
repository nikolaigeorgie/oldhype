import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: { flex: 1, marginHorizontal: Scaled.screen.width * 0.07 },
  buttonContainer: {
    marginTop: Scaled.screen.width * 0.14,
    width: 120,
    alignSelf: 'center',
  },
  textFieldsContainer: {
    justifyContent: 'flex-start',
    paddingBottom: 50,
  },
  headerText: {
    fontSize: 14,
    left: 6,
    color: Colors.HLighterGray,
    fontFamily: Fonts.type.black,
    paddingBottom: 5,
  },
});
