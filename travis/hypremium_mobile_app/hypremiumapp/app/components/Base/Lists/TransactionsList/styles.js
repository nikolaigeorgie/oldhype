import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Scaled,
  Colors,
  Fonts,
} from '../../../../themes/index';

export default StyleSheet.create({
  transactionsContainer: {
    flex: 3,
    backgroundColor: Colors.white,
    paddingTop: Scaled.screen.width * 0.03,
    zIndex: 0,
  },
  noTransactionsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.05,
    marginVertical: Scaled.screen.width * 0.03,
    ...ApplicationStyles.mediumShadow,
    elevation: 1,
    borderRadius: 15,
    height: Scaled.screen.width * 0.16,
  },
  noResultsContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noTransactionText: {
    alignSelf: 'center',
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
  },
  animationContainer: {
    height: '90%',
    width: '30%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
