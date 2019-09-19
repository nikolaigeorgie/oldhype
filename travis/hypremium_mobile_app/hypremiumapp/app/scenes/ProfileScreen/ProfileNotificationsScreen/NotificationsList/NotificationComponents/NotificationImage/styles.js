import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#D5D5D5',
    overflow: 'hidden',
    borderWidth: 0.5,
  },
  image: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
  },
  orderStyle: {
    padding: 5,
    borderRadius: 0,
    borderWidth: 0,
  },
});
