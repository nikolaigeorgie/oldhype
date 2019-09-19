import { StyleSheet } from 'react-native';
import { Scaled } from '../../themes';

export default StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    width: '80%',
    height: Scaled.screen.width / 6,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: Scaled.screen.width / 15,
    paddingHorizontal: Scaled.screen.width / 20,
  },
});
