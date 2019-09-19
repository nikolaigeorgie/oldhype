import { UserService } from 'hypremium-sdk';
import { createAction, createRefreshAction } from '../../../lib/ReduxUtils';
import { refreshSellerInfo } from '../../../lib/AmplifyUtils';
import { MyCognitoAuth } from '../../../lib/CognitoAuth';

/* Actions */
export const RECEIVED_SELLER_PROFILE = 'HP.USER.SELLER_PROFILES.RECEIVED_DATA';
export const RECEIVED_BALANCES = 'HP.USER.SELLER_PROFILES.RECEIVED_BALANCES';
export const RECEIVED_TRANSACTIONS =
  'HP.USER.SELLER_PROFILES.RECEIVED_TRANSACTIONS';
export const RECEIVED_PAYOUT_OPTIONS =
  'HP.USER.SELLER_PROFILES.RECEIVED_PAYOUT_OPTIONS';

export const RESET_SELLER_PROFILE = 'HP.USER.SELLER_PROFILES.RESET_DATA';
export const RESET_BALANCES = 'HP.USER.SELLER_PROFILES.RESET_BALANCES';
export const RESET_TRANSACTIONS = 'HP.USER.SELLER_PROFILES.RESET_TRANSACTIONS';
export const RESET_PAYOUT_OPTIONS =
  'HP.USER.SELLER_PROFILES.RESET_PAYOUT_OPTIONS';

export const CHANGE_STRIPE_ONBOARDING =
  'HP.USER.SELLER_PROFILES.CHANGE_STRIPE_STATUS';

export const RECEIVE_SELLER_PROFILE = 'RECEIVE_SELLER_PROFILE';

/* Action Creators */
export const receivedSellerProfile = createAction(RECEIVED_SELLER_PROFILE);
export const receivedBalances = createAction(RECEIVED_BALANCES);
export const receivedTransactions = createAction(RECEIVED_TRANSACTIONS);
export const receivedPayoutOptions = createAction(RECEIVED_PAYOUT_OPTIONS);

export const resetSellerProfile = createAction(RESET_SELLER_PROFILE);
export const resetBalances = createAction(RESET_BALANCES);
export const resetTransactions = createAction(RESET_TRANSACTIONS);
export const resetPayoutOptions = createAction(RESET_PAYOUT_OPTIONS);

export const receiveSellerProfile = sellerProfile => ({
  type: RECEIVE_SELLER_PROFILE,
  payload: sellerProfile,
});

/* Thunks */
export const refreshTokensIfNecessary = callback => (dispatch, getState) => {
  const {
    user: { sellerProfile },
  } = getState();
  if (sellerProfile.state === 'pending') {
    dispatch(refreshSellerInfo());
  }
  if (sellerProfile.state === 'approved' && !sellerProfile.refreshedTokens) {
    const myCognito = new MyCognitoAuth(dispatch);
    myCognito.callback = callback;
    myCognito.refreshUserTokens();
  }
};

export const updateSellerProfile = (id, refreshed_tokens) => async dispatch => {
  const sellerProfile = await dispatch(
    UserService.sellerProfiles.put({
      id,
      refreshed_tokens,
    }),
  );
  dispatch(receiveSellerProfile(sellerProfile));
  return sellerProfile;
};

export const getBalances = id => async dispatch => {
  const balances = await dispatch(
    UserService.sellerProfiles.getStripeBalance({ id }),
  );
  return balances;
};

export const refreshBalances = createRefreshAction({
  reset: resetBalances,
  request: getBalances,
  receive: receivedBalances,
});

export const getTransactions = id => async dispatch => {
  const transactions = await dispatch(
    UserService.sellerProfiles.getTransactionList({ id }),
  );
  return transactions;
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

export const refreshTransactions = createRefreshAction({
  reset: resetTransactions,
  request: getTransactions,
  receive: receivedTransactions,
});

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
