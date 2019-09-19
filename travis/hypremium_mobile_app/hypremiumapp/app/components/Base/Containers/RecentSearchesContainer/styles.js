import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    flex: 0.9,
  },
  headerTitle: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HMediumGray,
    shadowColor: Colors.white,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 30,
    shadowOpacity: 1.0,
    textAlign: 'left',
    paddingLeft: Scaled.screen.width * 0.03,
    justifyContent: 'center',
  },
  fadeStyle: {
    flex: 2.5,
    justifyContent: 'flex-start',
  },
});
