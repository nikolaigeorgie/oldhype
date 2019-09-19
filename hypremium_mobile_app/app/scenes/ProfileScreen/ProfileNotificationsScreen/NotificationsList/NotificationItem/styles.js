import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Scaled.screen.width * 0.02,
  },
  detailsContainer: {
    flex: 3,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    backgroundColor: Colors.red,
    paddingLeft: Scaled.screen.width / 15,
  },
  deleteImage: {
    width: Scaled.screen.width * 0.07,
    height: Scaled.screen.width * 0.07,
  },
  title: {
    paddingHorizontal: '5%',
  },
  redDot: {
    position: 'absolute',
    left: 11,
    width: 6,
    height: 6,
    backgroundColor: Colors.brightRed,
    borderRadius: 3,
  },
  spacer: {
    flex: 1.2,
    height: '100%',
    bottom: 5,
  },
});
