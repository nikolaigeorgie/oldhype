import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
    zIndex: 10,
    backgroundColor: Colors.white,
  },
  contentContainer: {
    flex: 0.8,
    justifyContent: 'flex-end',
    left: Scaled.screen.width * 0.12,
  },
  contentWrapper: {
    height: '30%',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h7,
  },
  subtitle: {
    fontFamily: Fonts.type.light,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h9,
  },
});
