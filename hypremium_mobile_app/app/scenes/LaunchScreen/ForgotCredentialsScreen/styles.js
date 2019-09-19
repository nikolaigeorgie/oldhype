import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  headerText: {
    fontFamily: Fonts.type.helvetica,
    fontSize: Scaled.fontSize.h3,
    fontWeight: '500',
    letterSpacing: -0.5,
  },
  textAndBlurbContainer: {
    flex: 0.8,
    width: '85%',
    justifyContent: 'center',
  },
  buttonContainer: {
    flex: 1,
    bottom: Scaled.screen.height * 0.06,
  },
  descriptionText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h12,
    marginTop: Scaled.screen.width / 8,
    alignSelf: 'center',
  },
});
