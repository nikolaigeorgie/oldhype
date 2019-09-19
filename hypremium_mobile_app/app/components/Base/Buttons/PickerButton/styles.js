import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';
import Scaled from '../../../../themes/Scaled';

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
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: Scaled.screen.width * 0.035,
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
    zIndex: 1,
    color: '#000',
    fontFamily: Fonts.type.light,
    fontWeight: '600',
    fontSize: 16,
  },
  downArrow: {
    height: 6,
    tintColor: 'rgba(0, 0, 0, 0.2)',
  },
  downArrowContainer: {
    justifyContent: 'center',
    flex: 1,
  },
});
