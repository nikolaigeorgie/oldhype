import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../../themes';
import { getDeviceModel } from '../../../../lib/utils/DeviceUtils';

const HEIGHT =
  getDeviceModel() === 'iPhone SE'
    ? Scaled.screen.height * 0.8
    : Scaled.screen.height * 0.65;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: Scaled.screen.width * 0.85,
    height: HEIGHT,
    backgroundColor: Colors.white,
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: Scaled.screen.width / 30,
  },
  closeIconContainer: {
    flex: 0.2,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: Scaled.screen.width / 30,
  },
  closeIcon: {
    width: 18,
    height: 18,
  },
});
