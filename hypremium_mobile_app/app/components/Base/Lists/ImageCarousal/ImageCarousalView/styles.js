import { StyleSheet } from 'react-native';
import { Scaled, Colors } from '../../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  customContainerStyle: {
    zIndex: 5,
  },
  activeDot: {
    borderRadius: (Scaled.screen.width * 0.03) / 2,
    marginHorizontal: -10,
    backgroundColor: Colors.black,
  },
  inActiveDot: {
    width: Scaled.screen.width * 0.03,
    height: Scaled.screen.width * 0.03,
    borderRadius: (Scaled.screen.width * 0.03) / 2,
    backgroundColor: 'rgba(0, 0, 0, 0.32)',
  },
  pagination: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: -Scaled.screen.width * 0.035,
  },
});
