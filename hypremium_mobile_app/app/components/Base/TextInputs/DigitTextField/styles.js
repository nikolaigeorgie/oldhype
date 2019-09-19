import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes/index';

const EDGE_BORDER_RADIUS = Scaled.screen.width / 40;

export default StyleSheet.create({
  containerView: {
    flex: 1,
    height: '100%',
    width: '100%',
    backgroundColor: Colors.silver,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h5,
  },
  leftDigit: {
    marginRight: 2,
    borderBottomLeftRadius: EDGE_BORDER_RADIUS,
    borderTopLeftRadius: EDGE_BORDER_RADIUS,
  },
  rightDigit: {
    marginLeft: 2,
    borderBottomRightRadius: EDGE_BORDER_RADIUS,
    borderTopRightRadius: EDGE_BORDER_RADIUS,
  },
});
