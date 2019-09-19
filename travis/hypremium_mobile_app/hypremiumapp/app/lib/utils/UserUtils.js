import { Crashlytics } from 'react-native-fabric';
import { AsyncStorage } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import {
  getDeviceTokens,
  submitDeviceToken,
} from '../../redux/User/Data/actions';
import { Images } from '../../themes';
import { signOutUser } from '../../redux/Core/actions';
import { userLogout } from '../../redux/Root/actions';

export function processAvatar(av) {
  if (!av || av.length === 0 || av === 'default_avatar.png') {
    return Images.defaultProfileIcon;
  }
  return {
    uri: av,
  };
}

export function profileImage(avatar) {
  if (
    avatar.uri === 'http://plachold.it/300x300.png' ||
    avatar.uri === 'data:image/jpeg;base64,'
  ) {
    return Images.defaultProfileIcon;
  }
  return avatar;
}

export function configureCrashlytics(username, email, uuid) {
  Crashlytics.setUserName(username);
  Crashlytics.setUserEmail(email);
  Crashlytics.setUserIdentifier(uuid);
}

export const logOutButtonPress = async (uuid, dispatch) => {
  NavigationActions.jump('storeScreen');
  NavigationActions.replace('launchScreen');
  const { device_tokens: deviceTokens } = await dispatch(getDeviceTokens(uuid));
  if (deviceTokens) {
    const currentToken = await AsyncStorage.getItem('device_token');
    const filteredTokens = await deviceTokens.filter(
      token => token !== currentToken,
    );
    await dispatch(submitDeviceToken(uuid, filteredTokens));
  }

  try {
    await dispatch(signOutUser());
  } catch (err) {
    // Clearing state if fails.
    await dispatch(userLogout());
  }
};
