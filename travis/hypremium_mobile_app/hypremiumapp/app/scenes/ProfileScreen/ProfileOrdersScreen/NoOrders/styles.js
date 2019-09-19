import { StyleSheet, Dimensions } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export default StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
    top: '10%',
    left: 0,
    bottom: 0,
    right: 0,
    height: SCREEN_HEIGHT,
  },
  centerNoContentIcon: {
    flex: 1,
    alignItems: 'center',
  },
  centerNoContent: {
    flex: 1,
  },
  noContentHeader: {
    top: -70,
    alignSelf: 'center',
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h7,
    textAlign: 'center',
    width: '100%',
  },
  noContentText: {
    top: -30,
    left: 0,
    right: 0,
    alignSelf: 'center',
    paddingHorizontal: 30,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
  },
  browseButton: {
    marginTop: '10%',
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingVertical: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    width: 150,
    shadowRadius: 3,
    shadowOpacity: 1.0,
    alignSelf: 'center',
  },
  browseButtonText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
    color: 'black',
  },
});
