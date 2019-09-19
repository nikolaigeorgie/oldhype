import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  selectSizeButton: {
    height: '100%',
    backgroundColor: Colors.HDarkGray,
    width: '69%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    right: 5,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    flex: 1,
    flexDirection: 'row',
  },
  downArrow: {
    height: 13,
    width: 13,
    tintColor: '#fff',
    marginLeft: 8,
  },
  sizeText: {
    fontFamily: Fonts.type.medium,
    color: '#fff',
    fontSize: Scaled.fontSize.h9,
    width: '66%',
    textAlign: 'center',
  },
});
