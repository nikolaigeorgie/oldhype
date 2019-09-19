import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  text: {
    fontFamily: Fonts.type.medium,
    color: Colors.white,
    fontSize: 14,
    textAlign: 'center',
    height: 20,
  },
  button: {
    marginTop: 20,
    marginBottom: 20,
    paddingVertical: 8,
    borderColor: Colors.white,
    backgroundColor: 'rgba(0, 0, 0, 0)',
    borderWidth: 2,
    borderRadius: 8,
  },
  loadingContainer: {
    flex: 1,
    height: 20,
  },
});
