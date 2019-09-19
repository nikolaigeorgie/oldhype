import { StyleSheet } from 'react-native';
import { Fonts, ApplicationStyles } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    width: 120,
    height: 40,
    backgroundColor: 'black',
    marginHorizontal: 8.5,
    borderRadius: 8.25,
    ...ApplicationStyles.baseShadow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Fonts.type.heavy,
    color: 'white',
    width: '100%',
    textAlign: 'center',
    fontSize: 13,
  },
  productCount: {
    fontFamily: Fonts.type.medium,
    color: 'white',
    fontSize: 10,
    bottom: 0.6,
  },
});
