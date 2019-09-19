import { StyleSheet, Dimensions } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../themes';

const SPACER = Dimensions.get('window').height / 4;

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
    height: 1200,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  bottomButton: {
    marginTop: ifIphoneX(30) || 20,
    marginBottom: ifIphoneX(30) || 20,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: 210,
    height: 50,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
  contactSupportText: {
    fontSize: 15,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
  contactSpacer: { height: SPACER },
});
