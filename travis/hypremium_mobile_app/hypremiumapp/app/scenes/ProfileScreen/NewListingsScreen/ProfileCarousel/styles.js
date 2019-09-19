import { StyleSheet, Dimensions } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  container: { flex: 1 },
  carouselContainer: {
    width: SCREEN_WIDTH,
    alignSelf: 'center',
    borderRadius: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 0.5,
  },
  contentContainerCustomStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
