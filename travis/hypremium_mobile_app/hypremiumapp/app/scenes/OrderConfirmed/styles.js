import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../themes';

export default StyleSheet.create({
  detailsCard: {
    height: Scaled.screen.width * 0.35,
    width: Scaled.screen.width * 0.75,
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
    alignSelf: 'center',
    borderRadius: Scaled.screen.width * 0.03,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  imageContainer: {
    height: '100%',
    width: '50%',
    justifyContent: 'center',
  },
  cardImage: {
    width: '70%',
    height: '80%',
    alignSelf: 'center',
  },
  detailCardDetails: {
    flexDirection: 'column',
    flex: 1,
  },
  detailCardTitle: {
    fontSize: Scaled.fontSize.h11,
    right: '1%',
    marginRight: '18%',
    width: '100%',
    fontFamily: Fonts.type.heavy,
  },
  viewOrderStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderDate: {
    color: '#858585',
    fontFamily: Fonts.type.roman,
    marginVertical: '5%',
    fontSize: Scaled.fontSize.h11,
  },
  brandImage: {
    width: Scaled.screen.width * 0.05,
    height: Scaled.screen.width * 0.03,
    marginRight: 7,
  },
  cardText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
});
