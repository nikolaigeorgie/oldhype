import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes/index';

const lineWidth = 2;
export default StyleSheet.create({
  containerView: {
    height: 75,
    width: '100%',
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
    shadowOpacity: 0.5,
    backgroundColor: '#fff',
  },
  line: {
    width: lineWidth,
    height: '25%',
    backgroundColor: '#eee',
    marginRight: 10,
  },
  longLine: {
    width: lineWidth,
    height: '50%',
    backgroundColor: '#eee',
    marginRight: 10,
  },
  text: {
    position: 'absolute',
    bottom: 5,
    left: -10,
    width: 100,
    fontFamily: Fonts.type.base,
    color: '#888',
  },
  arrow: {
    height: 20,
    width: 20,
    position: 'absolute',
    left: '47%',
    top: -5,
    zIndex: 2,
  },
  flatListContainer: {
    paddingLeft: 160,
    paddingRight: 150,
  },
});
