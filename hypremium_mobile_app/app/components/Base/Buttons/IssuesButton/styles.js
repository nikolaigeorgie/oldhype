import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    position: 'absolute',
    height: 48,
    backgroundColor: '#4D4D4D',
    bottom: 15,
    marginBottom: 25,
    ...ifIphoneX({
      bottom: 0,
    }),
    left: '12%',
    right: '12%',
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: Fonts.type.base,
    color: '#ddd',
    fontWeight: '600',
    marginTop: 5,
  },
  downArrow: {
    height: 10,
    width: 10,
    tintColor: '#ddd',
    marginTop: 3,
    left: 6,
  },
  itemCountText: {
    fontFamily: Fonts.type.base,
    color: '#AAA',
    fontWeight: '600',
    fontSize: 9,
    alignSelf: 'center',
  },
});
