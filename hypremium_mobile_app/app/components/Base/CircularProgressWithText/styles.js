import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Scaled, Fonts } from '../../../themes';

export default StyleSheet.create({
  mainContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: Scaled.screen.width / 20,
    marginBottom: Scaled.screen.width / 10,
  },
  innerCircleContainer: {
    height: '45%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  percentageText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h2,
    color: Colors.white,
  },
  labelText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.white,
  },
});
