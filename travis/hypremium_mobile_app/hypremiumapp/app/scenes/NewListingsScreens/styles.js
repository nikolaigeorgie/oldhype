import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts, Scaled } from '../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  headerContainer: {
    zIndex: 1,
    position: 'absolute',
    backgroundColor: 'white',
    right: 0,
    left: 0,
  },
  startSearchText: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    top: '13%',
  },
  noInputText: {
    fontWeight: '500',
    color: '#4A4A4A',
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    fontFamily: Fonts.type.base,
    top: ifIphoneX('6%') || Scaled.screen.width * 0.14,
  },
  searchResultsContainer: {
    flex: 1,
    top: '5%',
  },
  searchResultsContent: {
    flex: 1,
    padding: 10,
  },
  itemDoesNotExistContainer: {
    padding: 17,
    borderRadius: 6,
    width: '100%',
  },
  itemDoesNotExistText: {
    fontFamily: Fonts.type.medium,
    fontSize: 13,
    textAlign: 'center',
    color: Colors.cement,
  },
  itemDoesNotExistHereText: {
    fontFamily: Fonts.type.heavy,
  },
});
