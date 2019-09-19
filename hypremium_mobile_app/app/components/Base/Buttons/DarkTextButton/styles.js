import { StyleSheet } from 'react-native';
import {
  Colors,
  Fonts,
  Scaled,
  ApplicationStyles,
} from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    borderRadius: Scaled.screen.width / 50,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    height: Scaled.screen.width / 7,
  },
  disabled: {
    backgroundColor: Colors.white,
    ...ApplicationStyles.listingsShadow,
  },
  enabled: {
    backgroundColor: Colors.black,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h10,
  },
  disabledText: {
    color: Colors.HLightestGray,
  },
});
