import { StyleSheet } from 'react-native';
import { Styles, Fonts, Colors, Scaled } from '../../../../../themes/index';

const MARGIN_LEFT = Scaled.screen.width * 0.06;

export default StyleSheet.create({
  productRowView: {
    ...Styles.wideCard,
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginLeft: Scaled.screen.width * 0.03,
    paddingVertical: Scaled.screen.width * 0.03,
  },
  orderNumberText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HDarkGray,
    marginLeft: MARGIN_LEFT,
  },
  orderDateText: {
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
    fontFamily: Fonts.type.medium,
    marginLeft: MARGIN_LEFT,
  },
  priceText: {
    fontSize: Scaled.fontSize.h10,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.black,
    marginLeft: MARGIN_LEFT,
  },
  clockIcon: {
    position: 'absolute',
    left: 41,
    top: 52,
  },
  headerStatusCircle: {
    width: Scaled.screen.height * 0.0086,
    height: Scaled.screen.height * 0.0086,
    borderRadius: 10,
    top: Scaled.screen.width * 0.017,
    marginLeft: Scaled.screen.width * 0.015,
  },
  statusContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-start',
  },
  statusButton: {
    height: Scaled.screen.width * 0.01,
    width: Scaled.screen.width * 0.01,
    backgroundColor: 'red',
  },
  priceAndDot: {
    flexDirection: 'row',
  },
});
