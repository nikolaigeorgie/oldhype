import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.opacity.HDarkGray,
    width: '92%',
    alignSelf: 'center',
    paddingLeft: Scaled.screen.width * 0.05,
    marginVertical: 8,
    elevation: 1,
    borderRadius: 15,
    height: Scaled.screen.width * 0.25,
    overflow: 'hidden',
  },
  leftSide: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  imageLeft: {
    width: Scaled.screen.width / 8,
    height: Scaled.screen.width / 8,
    borderRadius: Scaled.screen.width / 16,
  },
});
