import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  bodyContainer: {
    flex: 1,
  },
  // image picker container
  imagesContainer: {
    flex: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  // bottom buttons container
  bottomButtonsContainer: {
    marginHorizontal: 25,
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    bottom: '-2%',
  },
  centerButton: {
    justifyContent: 'center',
  },
  ViewListingContainer: {
    bottom: '5%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
