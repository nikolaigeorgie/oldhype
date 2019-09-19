import { StyleSheet, Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  button: {
    width: '100%',
    marginVertical: height * 0.02,
  },
  buttonContainer: {
    width: '85%',
    alignItems: 'center',
    bottom: Scaled.screen.width * 0.2,
    marginHorizontal: 50,
  },
});
