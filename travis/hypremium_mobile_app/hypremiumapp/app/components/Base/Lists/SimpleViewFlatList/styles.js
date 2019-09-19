import { Dimensions, StyleSheet } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  cardContainer: {
    flex: 1,
    marginHorizontal: 6,
    marginVertical: 8,
    padding: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 4,
    shadowOpacity: 0.5,
    borderRadius: 7,
    maxWidth: '46%',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: SCREEN_WIDTH / 3.75,
    width: SCREEN_WIDTH / 3.75,
  },
});
