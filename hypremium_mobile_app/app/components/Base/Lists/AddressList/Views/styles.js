import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    flex: 0.15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: { height: 20, width: 20 },
  container: {
    width: Scaled.screen.width,
    height: '100%',
  },
  noAddressText: {
    fontFamily: Fonts.type.black,
    alignSelf: 'center',
    textAlign: 'center',
    flex: 1,
    fontSize: 18,
  },
  noAddressesContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
  },
  spacer: {
    height: Scaled.screen.height * 0.14,
  },
  borderedButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 45,
  },
  simpleLoaderContainer: {
    flex: 1,
    alignItems: 'center',
    width: '30%',
    height: '30%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
