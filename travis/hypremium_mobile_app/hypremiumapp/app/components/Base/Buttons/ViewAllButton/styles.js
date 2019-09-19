import { Dimensions, StyleSheet } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  blurredListItem: {
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 125,
    width: SCREEN_WIDTH / 1.25,
    marginRight: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
  },
  text: {
    textAlign: 'center',
    fontFamily: 'AvenirNext-HeavyItalic',
    fontSize: 26.5,
    fontWeight: '600',
  },
});
