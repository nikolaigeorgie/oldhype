import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../themes';

export default StyleSheet.create({
  scrollContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  contentContainerStyle: {
    alignItems: 'center',
    marginHorizontal: '2%',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  horizontalContentContainerStyle: {
    justifyContent: 'center',
  },
  mainViewContainer: {
    width: '100%',
    flexWrap: 'wrap',
    backgroundColor: 'transparent',
  },

  // custom header
  itemDoesNotExistContainer: {
    borderRadius: 6,
    top: Scaled.screen.width * 0.01,
    width: '100%',
  },
  itemDoesNotExistText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    color: Colors.cement,
  },
  itemDoesNotExistHereText: {
    fontFamily: Fonts.type.heavy,
  },
  loaderContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
