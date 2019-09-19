import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../../../themes';

export default StyleSheet.create({
  doneContainer: {
    height: '10%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
    right: '6%',
    top: '3%',
  },
  doneText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
  },
  getNotifiedText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h7,
  },
  contentTextContainer: {
    height: '23%',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: '5%',
  },
  descriptionText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h10,
    textAlign: 'center',
    color: Colors.HDarkGray,
    lineHeight: 22,
  },
  container: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    top: 0,
    left: 0,
    zIndex: 1,
  },
  sizeListContainer: {
    flex: 1,
    width: '85%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
