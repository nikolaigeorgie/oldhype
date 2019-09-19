import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsContainer: {
    flex: 3,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    paddingHorizontal: '5%',
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  deleteImage: {
    width: Scaled.screen.width * 0.07,
    height: Scaled.screen.width * 0.07,
    left: '5%',
    marginBottom: '6%',
  },
  redDot: {
    position: 'absolute',
    left: 5,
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
