import { StyleSheet } from 'react-native';
import Fonts from '../../../../themes/Fonts';
import { Scaled, Colors } from '../../../../themes';

const width = Scaled.screen.width / 2;
const height = Scaled.screen.width / 1.7;

export default StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width,
    height,
    paddingBottom: Scaled.screen.height * 0.01,
  },
  productItemContainer: {
    width: '80%',
    height: '90%',
  },
  product: {
    flex: 1,
  },
  container: {
    flex: 2,
  },
  imageContainer: {
    flex: 7,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  productName: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
  },
  productCategory: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HMediumGray,
  },
  productHighestOffer: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    color: Colors.black,
  },
});
