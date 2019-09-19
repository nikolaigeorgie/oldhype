import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  separatorInner: {
    height: '40%',
    width: Scaled.screen.height * 0.002463,
    backgroundColor: 'rgba(239,239,239, 1)',
    marginHorizontal: Scaled.screen.height * 0.012315,
  },
  separatorOuter: {
    height: '40%',
    width: Scaled.screen.height * 0.002463,
    backgroundColor: 'rgba(239,239,239, 1)',
  },
  itemText: {
    fontFamily: Fonts.type.base,
    position: 'absolute',
    width: Scaled.screen.height * 0.061576,
    textAlign: 'center',
    bottom: Scaled.screen.height * -0.0184729,
    fontSize: Scaled.fontSize.h8,
    alignSelf: 'center',
    fontWeight: '500',
    color: 'black',
  },
  centerSeparator: {
    height: '75%',
    width: Scaled.screen.height * 0.002463,
    backgroundColor: Colors.silverShroud,
  },
  currentItemContainer: {
    width: Scaled.screen.height * 0.0061576,
    flexDirection: 'column',
    alignItems: 'center',
  },
});
