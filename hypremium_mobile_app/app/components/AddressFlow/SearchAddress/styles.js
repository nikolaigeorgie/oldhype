import { Dimensions, StyleSheet } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  googlePlacesInput: {
    flex: 1,
    marginTop: 0,
  },
  lineSeparator: {
    width: screenWidth,
    height: 16,
    marginTop: 5,
  },
  addressContainer: {
    top: 0,
    right: 0,
    bottom: 0,
    width: screenWidth,
    flex: 1,
  },
});
