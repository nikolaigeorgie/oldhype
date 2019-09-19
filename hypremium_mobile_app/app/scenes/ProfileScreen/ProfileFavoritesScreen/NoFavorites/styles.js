import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

const CONTENT_OFFSET = Scaled.navBarOffset;

export default StyleSheet.create({
  noFavoritesContainer: {
    flex: 1,
    marginTop: CONTENT_OFFSET,
  },
  heartIcon: {
    height: Scaled.screen.width * 0.3,
    width: Scaled.screen.width * 0.32,
  },
  centerNoContent: {
    flex: 2,
    flexDirection: 'column',
  },
  noContentHeader: {
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h7,
    textAlign: 'center',
  },
  noContentIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: Scaled.screen.width * 0.1,
  },
  noContentText: {
    flex: 1,
    paddingHorizontal: '10%',
    paddingTop: Scaled.screen.width * 0.05,
    fontFamily: Fonts.type.base,
    color: Colors.steel,
    fontSize: Scaled.fontSize.h11,
    textAlign: 'center',
  },
  addItemsButton: {
    marginHorizontal: '15%',
    marginTop: Scaled.screen.width * 0.18,
    borderRadius: Scaled.screen.width * 0.02,
    backgroundColor: '#fff',
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 1.0,
  },
  addItemsButtonText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
    color: 'black',
  },
});
