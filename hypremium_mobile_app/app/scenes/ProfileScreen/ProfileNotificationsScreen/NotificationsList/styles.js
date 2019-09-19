import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  activityIndicator: {
    height: 56,
  },
  outerContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    zIndex: 2,
    marginTop: Scaled.screen.height / 50,
  },
  header: {
    fontSize: 17.5,
    fontFamily: Fonts.type.heavy,
    marginLeft: '4%',
  },
  textContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 1,
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
  },
  noInputText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
    fontFamily: Fonts.type.base,
  },
  noContentContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
  },
});
