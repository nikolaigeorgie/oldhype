import { UserService } from 'hypremium-sdk';
import { createAction, createRefreshAction } from '../../../lib/ReduxUtils';
import { refreshSellerInfo } from '../../../lib/AmplifyUtils';
import { MyCognitoAuth } from '../../../lib/CognitoAuth';

/* Actions */
export const RECEIVED_SELLER_PROFILE = 'HP.USER.SELLER_PROFILES.RECEIVED_DATA';
export const RECEIVED_PAYOUT_OPTIONS =
  'HP.USER.SELLER_PROFILES.RECEIVED_PAYOUT_OPTIONS';

export const RESET_SELLER_PROFILE = 'HP.USER.SELLER_PROFILES.RESET_DATA';
export const RESET_PAYOUT_OPTIONS =
  'HP.USER.SELLER_PROFILES.RESET_PAYOUT_OPTIONS';

export const CHANGE_STRIPE_ONBOARDING =
  'HP.USER.SELLER_PROFILES.CHANGE_STRIPE_STATUS';

export const RECEIVE_SELLER_PROFILE = 'RECEIVE_SELLER_PROFILE';

export const TOGGLE_VACATION_MODE = 'TOGGLE_VACATION_MODE';

/* Action Creators */
export const receivedSellerProfile = createAction(RECEIVED_SELLER_PROFILE);
export const receivedPayoutOptions = createAction(RECEIVED_PAYOUT_OPTIONS);

export const resetSellerProfile = createAction(RESET_SELLER_PROFILE);
export const resetPayoutOptions = createAction(RESET_PAYOUT_OPTIONS);

export const receiveSellerProfile = sellerProfile => ({
  type: RECEIVE_SELLER_PROFILE,
  payload: sellerProfile,
});

export const updateSellerProfile = (id, refreshedTokens) => async dispatch => {
  const sellerProfile = await dispatch(
    UserService.sellerProfiles.put({
      id,
      refreshed_tokens: refreshedTokens,
    }),
  );
  dispatch(receiveSellerProfile(sellerProfile));
  return sellerProfile;
};

/* Thunks */
export const refreshTokensIfNecessary = () => async (dispatch, getState) => {
  const { user } = getState();
  const { sellerProfile } = user;
  const count = user.data.notifications.unviewed;
  let updatedInfo = sellerProfile;
  if (sellerProfile.state === 'pending') {
    updatedInfo = await dispatch(refreshSellerInfo());
  }

  if (updatedInfo.state === 'approved' && !updatedInfo.refreshedTokens) {
    const myCognito = new MyCognitoAuth(dispatch);
    myCognito.count = count;
    myCognito.callback = async () => {
      const { id } = updatedInfo;
      await dispatch(updateSellerProfile(id, true));
      await dispatch(refreshSellerInfo());
    };
    myCognito.refreshUserTokens();
  }
};

export const getPayoutOptions = id => async dispatch => {
  const payoutOptions = await dispatch(
    UserService.sellerProfiles.payoutOptions({ id }),
  );
  return payoutOptions;
};

export const triggerStripePayout = (body, id) => async dispatch => {
  const stripePayout = await dispatch(
    UserService.sellerProfiles.stripePayout(body, { params: { id } }),
  );
  return stripePayout;
};

export const refreshPayoutOptions = createRefreshAction({
  reset: resetPayoutOptions,
  request: getPayoutOptions,
  receive: receivedPayoutOptions,
});

export const createSellerProfile = body => async dispatch => {
  const sellerProfile = await dispatch(UserService.sellerProfiles.post(body));
  return sellerProfile;
};

export const setupCustomStripe = (stripeInfo, id) => async dispatch => {
  const stripeResponse = await dispatch(
    UserService.sellerProfiles.setupStripe(stripeInfo, { params: { id } }),
  );

  return stripeResponse;
};

export const updateStripe = (stripeInfo, id) => async dispatch => {
  const stripeResponse = await dispatch(
    UserService.sellerProfiles.updateStripe(stripeInfo, { params: { id } }),
  );
  return stripeResponse;
};

export const addPayoutMethod = (id, externalAccountToken) => async dispatch => {
  const stripeResponse = await dispatch(
    UserService.sellerProfiles.addPayoutMethod(
      { external_account_token: externalAccountToken },
      {
        params: { id },
      },
    ),
  );
  return stripeResponse;
};

export const deletePayoutMethod = (id, externalAccountId) => async dispatch => {
  const stripeResponse = await dispatch(
    UserService.sellerProfiles.deletePayoutMethod(
      { external_account_id: externalAccountId },
      {
        params: { id },
      },
    ),
  );
  return stripeResponse;
};

export const toggleVacationMode = (vacationMode, id) => async dispatch => {
  await dispatch(
    UserService.sellerProfiles.put({ vacation_mode: vacationMode, id }),
  );
  await dispatch({ type: TOGGLE_VACATION_MODE, payload: vacationMode });
  return vacationMode;
};

export const updatePhotoID = (photos, id) => async dispatch => {
  const sellerUpdate = await dispatch(
    UserService.sellerProfiles.updatePhotoID(
      { front: photos.front.base64, back: photos.back.base64 },
      { params: { id } },
    ),
  );
  return sellerUpdate;
};
