import { StyleSheet } from 'react-native';
import Scaled from '../../../../../../themes/Scaled';
import Fonts from '../../../../../../themes/Fonts';
import Colors from '../../../../../../themes/Colors';

const borderRadius = Scaled.screen.width * 0.01;

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0,
  },
  productImage: {
    alignSelf: 'center',
    height: '95%',
    width: '95%',
    zIndex: 1,
  },
  soldOutText: {
    textAlign: 'center',
    bottom: Scaled.screen.width * 0.01,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
    position: 'absolute',
    color: '#BFBFBF',
    width: Scaled.screen.width * 0.425,
  },
  bottomCard: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 5,
    backgroundColor: 'white',
    top: Scaled.screen.width * 0.03,
    height: '32%',
    bottom: 0,
    width: Scaled.screen.width * 0.425,
    borderBottomRightRadius: borderRadius,
    borderBottomLeftRadius: borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Scaled.screen.width * 0.02,
  },
  textContainer: {
    justifyContent: 'space-between',
    height: '70%',
    width: '80%',
  },
  priceContainer: {
    height: '70%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    position: 'absolute',
    right: Scaled.screen.width * 0.02,
  },
  productName: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
  },
  productCategory: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
  },
  priceStyle: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
  },
});
