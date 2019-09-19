import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import DeviceInfo from 'react-native-device-info';

export const deviceKeyboardHeight = {
  568: 216, // SE & 5
  667: 216, // 6, 7, & 8
  736: 226, // 6, 7, & 8 Plus
  812: 291, // X
  896: 300, // XS MAX
};

const canTriggerHaptic = () => {
  const model = DeviceInfo.getModel();
  const notCompatible = new Set([
    'iPhone 6',
    'iPhone 6s',
    'iPhone 6s Plus',
    'iPhone 6 Plus',
    'iPhone 5s',
    'iPhone 5c',
    'iPad Mini',
    'iPhone 5',
    'iPhone 4S',
    'iPhone 4',
  ]);

  return !notCompatible.has(model);
};

export const getDeviceModel = () => DeviceInfo.getModel();

const USER_CAN_TRIGGER_FEEDBACK = canTriggerHaptic();

export const triggerHapticFeedback = (trigger = 'impactLight') => {
  if (USER_CAN_TRIGGER_FEEDBACK) {
    ReactNativeHapticFeedback.trigger(trigger, true);
  }
};

export const triggerMediumHapticFeedback = () => {
  if (USER_CAN_TRIGGER_FEEDBACK) {
    ReactNativeHapticFeedback.trigger('impactMedium', true);
  }
};

/*
  These two objects are used to animate the text inputs
  up when the keyboard shows.
*/
export const deviceKeyboardScrollBuffer = {
  568: 111, // SE & 5
  667: 117, // 6, 7, & 8
  736: 147, // 6, 7, & 8 Plus
  812: 192, // X
};

export const deviceKeyboardScrollToValue = {
  568: 105, // SE & 5
  667: 90, // 6, 7, & 8
  736: 75, // 6, 7, & 8 Plus
  812: 88, // X
};
