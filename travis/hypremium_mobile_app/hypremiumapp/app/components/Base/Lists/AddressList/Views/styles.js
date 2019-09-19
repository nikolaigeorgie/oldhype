import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  buttonStyle: {
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: Scaled.screen.width * 0.55,
    height: 45,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
  buttonContainer: {
    flex: 0.15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: { height: 20, width: 20 },
  buttonText: {
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
  container: {
    width: Scaled.screen.width,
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
