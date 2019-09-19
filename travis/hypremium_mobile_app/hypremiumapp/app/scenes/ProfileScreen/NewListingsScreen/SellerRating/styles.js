import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    alignSelf: 'center',
    ...ApplicationStyles.baseBottomShadow,
    borderRadius: 11,
    height: '4.4%',
    width: '37%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    top: Scaled.screen.width / 7,
    backgroundColor: 'white',
  },
  sellerRating: {
    fontFamily: Fonts.type.lightOblique,
    marginHorizontal: 5,
    color: '#484848',
    fontSize: Scaled.fontSize.h10,
  },
  sellerRatingNumber: {
    fontFamily: Fonts.type.heavyOblique,
    color: Colors.green,
    marginHorizontal: 5,
    fontSize: Scaled.fontSize.h10,
  },
});
