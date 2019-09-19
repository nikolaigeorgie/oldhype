import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../../../themes';

const DIAMETER = Scaled.screen.width / 35;

export default StyleSheet.create({
  mainContainer: {
    height: DIAMETER,
    width: DIAMETER,
    borderRadius: DIAMETER / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  enabled: {
    backgroundColor: Colors.green,
  },
  disabled: {
    borderColor: Colors.darkCloud,
    borderWidth: 0.5,
  },
});
