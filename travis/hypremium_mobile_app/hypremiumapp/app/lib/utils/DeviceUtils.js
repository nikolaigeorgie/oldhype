import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

export const deviceKeyboardHeight = {
  568: 216, // SE & 5
  667: 216, // 6, 7, & 8
  736: 226, // 6, 7, & 8 Plus
  812: 291, // X
};

export const triggerHapticFeedback = (trigger = 'impactLight') =>
  ReactNativeHapticFeedback.trigger(trigger, true);

export const triggerMediumHapticFeedback = () =>
  ReactNativeHapticFeedback.trigger('impactMedium', true);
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
