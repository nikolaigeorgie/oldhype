import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Colors } from '../../../../themes';

const { width } = Scaled.screen;
const BRANDLIST_WIDTH_AND_HEIGHT = width / 5;

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  flatListContainer: {
    height: '100%',
    alignItems: 'flex-start',
  },
  brandListItem: {
    height: BRANDLIST_WIDTH_AND_HEIGHT,
    width: BRANDLIST_WIDTH_AND_HEIGHT,
    marginHorizontal: BRANDLIST_WIDTH_AND_HEIGHT / 3,
    marginVertical: BRANDLIST_WIDTH_AND_HEIGHT / 2.8,
    borderRadius: BRANDLIST_WIDTH_AND_HEIGHT / 2,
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
    width: BRANDLIST_WIDTH_AND_HEIGHT,
    height: BRANDLIST_WIDTH_AND_HEIGHT,
  },
});
