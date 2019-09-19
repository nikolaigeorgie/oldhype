import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    width: '100%',
    height: Scaled.screen.height < 600 ? 40 : 50,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: '#bbb',
    shadowOpacity: 1,
    shadowRadius: 4.0,
    shadowOffset: { width: 0.5, height: 2 },
  },
  text: {
    color: Colors.black,
    fontWeight: '900',
    fontSize: Scaled.fontSize.h5,
    fontFamily: Fonts.type.medium,
  },
});
