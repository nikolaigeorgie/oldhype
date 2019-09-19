import { Alert } from 'react-native';

export const oneButtonAlert = (title, body, button) => {
  Alert.alert(title, body, [button], {
    cancelable: false,
  });
};

export const twoButtonAlert = (title, body, leftButton, rightButton) => {
  Alert.alert(title, body, [leftButton, rightButton], {
    cancelable: false,
  });
};

/*
  Buttons must each be an object with a text and onPress key,
  and an optional style key which can either be:
    'default', 'cancel', or 'destructive'
*/
