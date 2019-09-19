import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../../themes';

const CONTAINER_WIDTH = Scaled.screen.width;
const CONTAINER_HEIGHT = Scaled.screen.height;

export default StyleSheet.create({
  container: {
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: CONTAINER_WIDTH / 40,
    ...ApplicationStyles.lightWhiteShadow,
  },
  mySizeHeader: {
    color: Colors.black,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    bottom: Scaled.screen.width * 0.03,
  },
  mySizeContainer: {
    height: CONTAINER_WIDTH / 3,
    marginBottom: CONTAINER_WIDTH / 16,
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  sizeContainer: {
    height: CONTAINER_HEIGHT / 4,
    marginBottom: CONTAINER_HEIGHT / 16,
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  filterContainer: {
    height: CONTAINER_HEIGHT / 13,
    width: CONTAINER_WIDTH / 1.22,
  },
  flatListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTextSelected: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h7,
    marginHorizontal: Scaled.screen.width * 0.05,
    fontWeight: '700',
    color: '#000',
  },
  itemTextNotSelected: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
    marginHorizontal: Scaled.screen.width * 0.05,
    color: Colors.black,
  },
  listItem: {
    marginLeft: -3.5,
  },
});
