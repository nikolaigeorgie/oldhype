import {
  signIn,
  signOut,
  refreshAuthStatus,
  refreshUserInfo,
  refreshSellerInfo,
} from '../../lib/AmplifyUtils';
import { createAction } from '../../lib/ReduxUtils';
import { fetchUserData, loadCoreData } from '../store/bulk-loaders';
import { userLogout } from '../Root/actions';
import { refreshPayoutOptions } from '../User/SellerProfiles/actions';

export const SET_AUTH_STATUS = 'HP.CORE.SET_AUTH_STATUS';
export const BEGIN_STARTUP = 'HP.CORE.BEGIN_STARTUP';
export const END_STARTUP = 'HP.CORE.END_STARTUP';

/* Action Creators */
export const beginStartup = createAction(BEGIN_STARTUP);
export const endStartup = createAction(END_STARTUP);
export const setAuthStatus = createAction(SET_AUTH_STATUS);

/* Thunks */

export function loadDataForSignedInUser(user) {
  return async dispatch => {
    await Promise.all([
      dispatch(fetchUserData(user.username)),
      dispatch(refreshUserInfo()),
    ]);
    await dispatch(setAuthStatus(true));
  };
}
// returns if call is successful, if not also returns human readable error message.
export function signInUser(name, pass) {
  return async dispatch => {
    try {
      const user = await signIn(name, pass);
      await dispatch(loadDataForSignedInUser(user));
      const seller = await dispatch(refreshSellerInfo());
      if (seller.id) {
        await dispatch(refreshPayoutOptions(seller.id));
      }
      return {
        message: '',
        success: true,
      };
    } catch (err) {
      return {
        message: err.message,
        success: false,
      };
    }
  };
}

export function signOutUser() {
  return async dispatch => {
    await Promise.all([signOut(), dispatch(setAuthStatus(false))]);
  };
}

export function startApp() {
  // eslint-disable-next-line no-unused-vars
  return async dispatch => {
    await dispatch(beginStartup());
    await dispatch(refreshAuthStatus());
    await dispatch(loadCoreData());
    await dispatch(endStartup());
  };
}
