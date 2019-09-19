import { StyleSheet } from 'react-native';
import { Scaled } from '../../../themes';

export default StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    height: Scaled.screen.width * 0.2,
    width: Scaled.screen.width * 0.2,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: Scaled.screen.width * 0.09,
    marginBottom: Scaled.screen.width * 0.12,
  },
});
