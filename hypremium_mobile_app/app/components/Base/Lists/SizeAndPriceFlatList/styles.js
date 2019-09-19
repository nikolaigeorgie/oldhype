import { StyleSheet } from 'react-native';
import { ApplicationStyles, Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    zIndex: 10,
  },
  flatList: {
    marginTop: Scaled.screen.height * 0.15,
  },
  priceAndSizeContainer: {
    height: Scaled.screen.width * 0.21,
    width: '100%',
    paddingHorizontal: Scaled.screen.width * 0.08,
    ...ApplicationStyles.baseShadow,
    borderRadius: 8,
    marginBottom: Scaled.screen.width * 0.05,
    backgroundColor: '#fff',
  },
  priceAndSizeButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flatListContainer: {
    marginTop: Scaled.screen.width * 0.03,
    marginHorizontal: Scaled.screen.width * 0.07,
  },
  sizeText: {
    fontFamily: Fonts.type.base,
    fontWeight: '700',
    fontSize: Scaled.fontSize.h3,
    width: '50%',
  },
  sizeContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'column',
    flex: 1,
    alignItems: 'flex-end',
  },
  deadStockText: {
    fontFamily: Fonts.type.base,
    fontWeight: '300',
    fontSize: Scaled.fontSize.h11,
    color: '#666',
    marginBottom: -2,
  },
  priceText: {
    fontFamily: Fonts.type.helvetica,
    fontWeight: '400',
    fontSize: Scaled.fontSize.h3,
  },
  disabledText: {
    fontFamily: Fonts.type.base,
    fontWeight: '700',
    fontSize: Scaled.fontSize.h3,
    color: 'rgba(0, 0, 0, 0.6)',
    width: '40%',
  },
  soldOutText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    marginLeft: '5%',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  disabledPrice: {
    color: 'rgba(0, 0, 0, 0.6)',
  },
  getNotifiedButton: {
    borderWidth: 1.3,
    borderColor: '#4A4A4A',
    width: '64%',
    height: '30%',
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    left: '8%',
  },
  getNotifiedText: {
    color: '#4A4A4A',
    fontFamily: Fonts.type.heavy,
    width: '90%',
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: Scaled.fontSize.h11,
    top: 1,
  },
});
