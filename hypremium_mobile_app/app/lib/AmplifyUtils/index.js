import { Auth } from 'aws-amplify';
import uuidv4 from 'uuid/v4';
import { AsyncStorage } from 'react-native';
import { setAuthStatus } from '../../redux/Core/actions';
import {
  receivedUserData,
  getUserData,
  createUserSettings,
} from '../../redux/User/Data/actions';
import {
  resetSellerProfile,
  receivedSellerProfile,
  refreshPayoutOptions,
} from '../../redux/User/SellerProfiles/actions';
import { receivedUserSettings } from '../../redux/User/Settings/actions';
import {
  filterUserData,
  filterUserSettings,
  filterSellerProfile,
  filterUserAttributes,
} from './filters';
import AppConfig from '../../config/AppConfig';

export async function signIn(name, pass) {
  const user = await Auth.signIn(name, pass);
  return user;
}

export async function signOut() {
  return Auth.signOut();
}

export async function resetPasswordCodeTrigger(username) {
  const codeTriggerResponse = await Auth.forgotPassword(username);
  return codeTriggerResponse;
}

export async function resetPasswordWithCode(username, code, newPassword) {
  const data = await Auth.forgotPasswordSubmit(username, code, newPassword);
  return data;
}

export async function getCurrentUserAttributes() {
  const cognitoUser = await Auth.currentUserPoolUser();
  const cognitoAttributes = await Auth.userAttributes(cognitoUser);
  const attributes = { username: cognitoUser.username };
  cognitoAttributes.forEach(attribute => {
    attributes[attribute.Name] = attribute.Value;
  });

  return attributes;
}

export function refreshUserInfo() {
  return async dispatch => {
    try {
      /* Request core user data */
      const userAttributes = filterUserAttributes(
        await getCurrentUserAttributes(),
      );
      const { sellerProfile, settings, ...userData } = filterUserData(
        await dispatch(getUserData(userAttributes.uuid)),
      );

      /* Combine/Filter core user data */
      const userInfo = {
        ...userAttributes,
        ...userData,
      };

      const sellerProfileInfo = filterSellerProfile(sellerProfile);
      const userSettingsInfo = filterUserSettings(settings);

      /* Receive core user data */
      dispatch(receivedUserData(userInfo));
      dispatch(receivedSellerProfile(sellerProfileInfo));
      dispatch(receivedUserSettings(userSettingsInfo));
    } catch (err) {
      /* Populate core user data with default values */
      dispatch(receivedUserData({}));
      dispatch(receivedUserData({}));
      dispatch(receivedUserData({}));
      throw err;
    }
  };
}

export function refreshSellerInfo(shouldResetSellerProfile = true) {
  return async dispatch => {
    try {
      /* Reset core user data */

      if (shouldResetSellerProfile) {
        await dispatch(resetSellerProfile());
      }

      /* Request core user data */
      const userAttributes = filterUserAttributes(
        await getCurrentUserAttributes(),
      );
      const data = await dispatch(getUserData(userAttributes.uuid));
      const { sellerProfile } = filterUserData(data);
      /* Combine/Filter core user data */
      const sellerProfileInfo = filterSellerProfile(sellerProfile);
      /* Receive core user data */
      dispatch(receivedSellerProfile(sellerProfileInfo));
      return sellerProfileInfo;
    } catch (err) {
      /* Populate core user data with default values */
      dispatch(receivedUserData({}));
      throw err;
    }
  };
}

export function refreshAuthStatus() {
  return async dispatch => {
    try {
      await dispatch(refreshUserInfo());
      const seller = await dispatch(refreshSellerInfo());
      if (seller.id) {
        await dispatch(refreshPayoutOptions(seller.id));
      }
      await dispatch(setAuthStatus(true));
      return true;
    } catch (err) {
      await dispatch(setAuthStatus(false));
      return false;
    }
  };
}

export async function updateOnboardingState(state) {
  const cognitoUser = await Auth.currentUserPoolUser();
  await Auth.updateUserAttributes(cognitoUser, {
    'custom:onboarding_status': state,
  });
  return state;
}

export async function resetAuthFlow() {
  await AsyncStorage.removeItem('TempAuthCreds');
}

export async function initAuthFlow(phoneNumber) {
  const user = {
    username: uuidv4(),
    password: `T3mp:${uuidv4()}`, // TODO: replace with crypto secure password
    attributes: {
      name: '',
      email: `guest${uuidv4()}@hypremium.com`,
      birthdate: '',
      phone_number: phoneNumber,
      'custom:onboarding_status': 'ACCOUNT_SETUP',
    },
  };
  const cognitoUser = await Auth.signUp(user);
  await AsyncStorage.setItem('TempAuthCreds', JSON.stringify(user));
  return cognitoUser;
}

export async function confirmAuthFlow(code, dispatch) {
  const user = JSON.parse(await AsyncStorage.getItem('TempAuthCreds'));
  try {
    await Auth.confirmSignUp(user.username, code, {
      forceAliasCreation: AppConfig.environment !== 'production',
    });
    await Auth.signIn(user.username, user.password);
    await dispatch(createUserSettings(user.username));
    return {
      success: true,
      message: '',
    };
  } catch (err) {
    return {
      success: false,
      message: err.message || 'Incorrect code entered',
    };
  }
}

export async function finishAuthFlow(password, attributes) {
  const user = JSON.parse(await AsyncStorage.getItem('TempAuthCreds'));
  const cognitoUser = await Auth.currentUserPoolUser();
  await Auth.updateUserAttributes(cognitoUser, attributes);
  await updateOnboardingState('BRANDS_SETUP');
  await Auth.changePassword(cognitoUser, user.password, password);
  await resetAuthFlow();
}

export async function changeCognitoPassword(oldPassword, newPassword) {
  const cognitoUser = await Auth.currentAuthenticatedUser();
  const result = await Auth.changePassword(
    cognitoUser,
    oldPassword,
    newPassword,
  );
  return result;
}

export async function updateCognitoAttributes(attributes, dispatch) {
  const cognitoUser = await Auth.currentAuthenticatedUser();
  const updatedUserAttributes = await Auth.updateUserAttributes(
    cognitoUser,
    attributes,
  );
  await dispatch(refreshUserInfo());
  return updatedUserAttributes;
}
