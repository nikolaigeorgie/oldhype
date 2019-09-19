import { StyleSheet, Dimensions } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  container: {
    height: '100%',
    width: SCREEN_WIDTH,
    flexDirection: 'column',
  },
  contentContainerStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  productFlatList: {
    flex: 1,
    height: 100,
    width: SCREEN_WIDTH,
  },
});
