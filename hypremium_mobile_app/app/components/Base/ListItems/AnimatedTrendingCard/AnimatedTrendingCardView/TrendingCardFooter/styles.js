import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../../../themes';

const FOOTER_RADIUS = (Scaled.screen.width * 0.05) / 2;

export default StyleSheet.create({
  container: {
    flex: 0.5,
    borderBottomLeftRadius: FOOTER_RADIUS,
    paddingHorizontal: Scaled.screen.width * 0.02,
    alignItems: 'center',
    borderBottomRightRadius: FOOTER_RADIUS,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewingsToday: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
