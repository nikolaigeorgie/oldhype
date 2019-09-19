import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  addNewCardContainer: {
    paddingHorizontal: Scaled.screen.width * 0.053,
  },
  h1: {
    fontSize: Scaled.fontSize.h1,
    fontFamily: Fonts.type.black,
    alignSelf: 'center',
  },
  h2: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h2,
    alignSelf: 'center',
  },
  h3: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h3,
    alignSelf: 'center',
  },
  h4: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h4,
    alignSelf: 'center',
  },
  h5: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h5,
    alignSelf: 'center',
  },
  h6: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
    alignSelf: 'center',
  },
  h7: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h7,
    alignSelf: 'center',
  },
  h8: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h8,
    alignSelf: 'center',
  },
  h9: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h9,
    alignSelf: 'center',
  },
});
