import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    height: Scaled.screen.width / 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginHorizontal: 20,
  },
  imageContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  rankContainer: {
    flex: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '5%',
  },
  rankText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h8,
  },
  descriptionContainer: {
    flex: 5,
    height: '70%',
    right: Scaled.screen.width * 0.03,
    justifyContent: 'space-between',
  },
  titleText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
  },
  categoryText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
  },
});
