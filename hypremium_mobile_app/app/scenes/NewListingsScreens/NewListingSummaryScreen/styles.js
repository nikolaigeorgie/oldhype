import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  bodyContainer: {
    flex: 1,
  },
  feeContainerWrapper: { flex: 1, justifyContent: 'flex-start' },
  summaryContainer: { flex: 0.5 },
  // image picker container
  imagesContainer: {
    flex: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  feeContainer: {
    justifyContent: 'flex-end',
    flex: 0.5,
    marginHorizontal: 20,
  },
  bottomContent: {
    flex: 0.4,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ViewListingContainer: {
    bottom: '5%',
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
