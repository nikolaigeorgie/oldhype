import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginHorizontal: 20,
    zIndex: 2,
  },
  text: {
    fontSize: Scaled.fontSize.h7,
    textAlign: 'center',
    flex: 1,
  },
  white: {
    color: Colors.white,
  },
  imageViewLeft: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'space-around',
  },
  imageViewRight: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'space-around',
  },
  image: {
    height: 20,
    width: 20,
  },
  loader: {
    height: 50,
    width: 20,
    bottom: '40%',
  },
  titleContainer: {
    flex: 4,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
});
