import { StyleSheet, Dimensions } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts } from '../../../../themes/index';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    width: SCREEN_WIDTH,
  },
  scrollContainer: {
    flex: 1,
  },
  headerLabel: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 20,
    fontFamily: Fonts.type.black,
  },
  fieldContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  whiteSaveButton: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: ifIphoneX(70) || '20%',
  },
  saveButton: {
    width: '40%',
    alignSelf: 'center',
    top: '15%',
  },
  disclaimerText: {
    fontFamily: Fonts.type.medium,
    textAlign: 'center',
    fontSize: 12,
    top: '20%',
  },
  disclaimerTextInner: {
    fontFamily: Fonts.type.black,
  },
  streetAddressInput: {
    width: '60%',
    height: 50,
  },
  secondaryAddress: {
    width: '36%',
    height: 50,
  },
  shortInputContainer: {
    width: '40%',
    height: 50,
  },
  longInputContainer: {
    width: '56%',
    height: 50,
  },
});
