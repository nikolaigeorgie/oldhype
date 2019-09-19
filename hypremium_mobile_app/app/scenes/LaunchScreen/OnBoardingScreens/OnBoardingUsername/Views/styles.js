import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  textInputContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: Scaled.screen.height * 0.06,
    position: 'absolute',
    top: 0,
  },
  horizontalRule: {
    width: '80%',
    borderColor: Colors.HLightestGray,
    borderBottomWidth: 0.6,
    marginTop: Scaled.screen.height * 0.045,
    marginBottom: Scaled.screen.height * 0.045,
  },
});
