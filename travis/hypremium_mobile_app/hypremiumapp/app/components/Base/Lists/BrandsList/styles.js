import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Colors } from '../../../../themes';

const { width } = Scaled.screen;
const BRANDLIST_WIDTH_AND_HEIGHT = width / 4;

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  flatListContainer: {
    height: '100%',
    alignItems: 'center',
  },
  brandListItem: {
    height: BRANDLIST_WIDTH_AND_HEIGHT,
    width: BRANDLIST_WIDTH_AND_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    marginHorizontal: BRANDLIST_WIDTH_AND_HEIGHT / 9,
    marginVertical: BRANDLIST_WIDTH_AND_HEIGHT / 9,
    borderRadius: BRANDLIST_WIDTH_AND_HEIGHT / 15,
  },
  whiteCardListItem: {
    ...ApplicationStyles.lightWhiteShadow,
    bottom: 5,
  },
  blackCardListItem: {
    shadowColor: Colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: BRANDLIST_WIDTH_AND_HEIGHT * 0.6,
    height: BRANDLIST_WIDTH_AND_HEIGHT * 0.6,
  },
});
