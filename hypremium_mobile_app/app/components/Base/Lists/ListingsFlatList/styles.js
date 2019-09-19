import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    overflow: 'hidden',
  },
  flatListContainer: {
    marginTop: 0,
    padding: 25,
    overflow: 'hidden',
    paddingBottom: Scaled.screen.width / 1.7,
  },
  loaderContainer: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
  },
});
