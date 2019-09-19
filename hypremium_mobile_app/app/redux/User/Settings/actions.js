import { UserService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import { createRefreshAction } from '../../../lib/ReduxUtils/api-utils';
import { snakeCaseToCamelCase } from '../../../lib/AmplifyUtils/filters';

/* Actions */
export const RECEIVED_USER_SETTINGS = 'HP.USER.USER_SETTINGS.RECEIVED_DATA';
export const RESET_USER_SETTINGS = 'HP.USER.USER_SETTINGS.RESET_DATA';
/* Action Creators */
export const resetUserSettings = createAction(RESET_USER_SETTINGS);
export const receivedUserSettings = createAction(RECEIVED_USER_SETTINGS);
/* Thunks */
export const indexUserSettings = () => async dispatch => {
  const userSettings = await dispatch(UserService.userSettings.index());
  return userSettings;
};

export const refreshUserSettings = createRefreshAction({
  reset: resetUserSettings,
  request: indexUserSettings,
  receive: receivedUserSettings,
});

export const updateUserSettings = params => async dispatch => {
  const userSettings = await dispatch(UserService.userSettings.put(params));
  const result = snakeCaseToCamelCase(params);
  dispatch(receivedUserSettings(result));
  return userSettings;
};
