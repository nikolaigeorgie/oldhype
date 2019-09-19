import { StyleSheet } from 'react-native';
import { Fonts, Colors } from '../../../../../../themes';

export default StyleSheet.create({
  containerView: {
    borderRadius: 7,
    shadowColor: '#bbb',
    shadowOffset: { width: 0.5, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
    elevation: 3,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    height: 30,
  },
  text: {
    fontSize: 16,
    height: '100%',
    fontFamily: Fonts.type.medium,
    fontWeight: '800',
    color: Colors.dimmedText,
    letterSpacing: 0,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
