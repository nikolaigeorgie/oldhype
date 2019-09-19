import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Fonts,
  Colors,
  Scaled,
} from '../../../../../themes/index';

const MARGIN_LEFT = Scaled.screen.width * 0.06;

export default StyleSheet.create({
  productRowView: {
    flexDirection: 'row',
    paddingVertical: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.03,
    marginHorizontal: Scaled.screen.width * 0.05,
    marginVertical: 12,
    borderRadius: Scaled.screen.width * 0.05,
    flex: 1,
    height: Scaled.screen.width * 0.4,
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
  },
  productImage: {
    height: Scaled.screen.width * 0.32,
    width: Scaled.screen.width * 0.32,
    alignSelf: 'center',
  },
  productText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    marginLeft: MARGIN_LEFT,
  },
  productInfoView: {
    flex: 1,
    justifyContent: 'space-between',
  },
  orderNumberText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    marginLeft: MARGIN_LEFT,
    marginTop: '1%',
  },
  orderDateText: {
    fontSize: Scaled.fontSize.h11,
    color: Colors.sterlingIron,
    fontFamily: Fonts.type.medium,
    marginLeft: MARGIN_LEFT,
    marginTop: '1%',
  },
  priceText: {
    fontSize: Scaled.fontSize.h10,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.medium,
    marginLeft: MARGIN_LEFT,
    marginTop: '1%',
  },
  clockIcon: {
    position: 'absolute',
    left: 41,
    top: 52,
  },
  headerStatusCircle: {
    width: 8,
    height: 8,
    borderRadius: 5,
    marginLeft: Scaled.screen.width * 0.03,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusButton: {
    height: Scaled.screen.width * 0.01,
    width: Scaled.screen.width * 0.01,
    backgroundColor: 'red',
  },
});
