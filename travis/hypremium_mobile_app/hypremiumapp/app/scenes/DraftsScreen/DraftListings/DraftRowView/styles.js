import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes/';

export default StyleSheet.create({
  deleteButton: {
    width: 20,
    position: 'absolute',
    left: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    height: '100%',
    overflow: 'hidden',
  },
  deleteButtonImage: {
    height: 20,
    width: 20,
    overflow: 'hidden',
  },
  rowContainer: {
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 1,
    borderRadius: 10,
    marginHorizontal: '6.75%',
    marginVertical: 10,
    backgroundColor: 'white',
  },
  productRowView: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  productInfoView: {
    flex: 1,
    marginTop: 18,
  },
  imageContainer: {
    alignSelf: 'center',
  },
  productImage: {
    height: 85,
    width: 85,
    marginLeft: 15,
    alignSelf: 'center',
  },
  productName: {
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  productSize: {
    fontSize: Scaled.fontSize.h11,
    marginTop: 7,
    left: 3,
    fontFamily: Fonts.type.medium,
  },
  productText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
    overflow: 'hidden',
    marginLeft: 20,
  },
  productPrice: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    fontSize: Scaled.fontSize.h10,
    fontFamily: Fonts.type.medium,
    overflow: 'hidden',
  },
  orderText: {
    fontSize: 12,
  },
  orderDateText: {
    fontSize: 12,
    color: Colors.steel,
    overflow: 'hidden',
  },
  clockIcon: {
    position: 'absolute',
    left: 41,
    top: 52,
    overflow: 'hidden',
  },
});
