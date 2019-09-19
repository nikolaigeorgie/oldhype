import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    height: Scaled.screen.width * 0.2,
    justifyContent: 'flex-start',
    marginTop: Scaled.screen.height * 0.012,
    marginRight: Scaled.screen.height * 0.039,
  },
  timeContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-around',
  },
  timeText: {
    color: Colors.white,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h5,
  },
  labelContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: Scaled.screen.height * 0.0123,
    justifyContent: 'space-around',
    alignItems: 'stretch',
  },
  labelText: {
    color: Colors.white,
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h12,
  },
});
