import { StyleSheet } from 'react-native';
import { Fonts } from '../../../themes';

export default StyleSheet.create({
  brandsListContainer: {
    opacity: 0,
    top: 0,
  },
  sectionHeader: {
    ...Fonts.style.generalHeader,
    bottom: 25,
  },
  shopAllWrapper: {
    right: 30,
    alignItems: 'flex-end',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    flex: 1,
    backgroundColor: 'transparent',
    shadowRadius: 3.0,
    zIndex: 5,
  },
  filterContainer: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    shadowRadius: 3.0,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    marginTop: 15,
  },
});
