import { StyleSheet } from 'react-native';
import { Fonts, ApplicationStyles, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    width: 120,
    height: 40,
    backgroundColor: 'white',
    marginHorizontal: 8.5,
    paddingHorizontal: 12,
    borderRadius: 8.25,
    ...ApplicationStyles.baseShadow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Fonts.type.heavy,
    color: '#888888',
    width: '100%',
    textAlign: 'center',
    fontSize: Scaled.fontSize.h10,
  },
  productCount: {
    fontFamily: Fonts.type.medium,
    color: '#C7C7C7',
    fontSize: 10,
    bottom: 0.6,
  },
});
