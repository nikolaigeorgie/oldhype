import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: '#bbb',
    shadowOpacity: 1,
    shadowRadius: 4.0,
    shadowOffset: { width: 0.5, height: 2 },
  },
  materialContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 30,
    borderRadius: 8,
    shadowColor: '#bbb',
    shadowOpacity: 1,
    shadowRadius: 4.0,
    shadowOffset: { width: 0.5, height: 2 },
  },
  text: {
    position: 'absolute',
    left: 15,
    zIndex: 1,
    color: '#4A4A4A',
    fontFamily: 'Avenir-Medium',
    fontWeight: '900',
  },
  materialText: {
    position: 'absolute',
    left: 20,
    zIndex: 1,
    color: '#000',
    fontFamily: Fonts.type.light,
    fontWeight: '600',
    fontSize: 16,
  },
  downArrow: {
    height: 6,
    position: 'absolute',
    tintColor: 'rgba(0, 0, 0, 0.2)',
  },
});
