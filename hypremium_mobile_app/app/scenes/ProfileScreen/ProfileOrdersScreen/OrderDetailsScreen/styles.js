import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
  spinningLoader: { height: '20%', width: 85 },
  scrollContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    paddingBottom: Scaled.screen.width / 5,
  },
  orderConfirmationContainer: {
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingHorizontal: Scaled.screen.width / 12,
  },
  emailLabel: {
    fontFamily: Fonts.type.light,
    marginBottom: Scaled.screen.width / 40,
  },
  emailText: {
    fontFamily: Fonts.type.medium,
  },
});
